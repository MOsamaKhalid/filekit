from flask import Flask, render_template, request, send_file, jsonify
from PIL import Image, ImageOps, ImageDraw, ImageFont
import pymupdf as fitz
import io, os, csv, json, zipfile, threading, webbrowser, socket, platform, shutil, subprocess, tempfile
import xml.etree.ElementTree as ET
import openpyxl
from pathlib import Path

app = Flask(__name__)
app.config['MAX_CONTENT_LENGTH'] = 300 * 1024 * 1024  # 300 MB
app.config['TEMPLATES_AUTO_RELOAD'] = True

IMG_EXTS = {'.jpg','.jpeg','.png','.webp','.gif','.bmp','.tiff','.tif','.ico'}

# ── Gifsicle detection ─────────────────────────────────────────────────────────

def _find_gifsicle():
    """Return path to gifsicle binary: system PATH first, then bundled Windows exe."""
    sys_bin = shutil.which('gifsicle')
    if sys_bin:
        return sys_bin
    if platform.system() == 'Windows':
        bundled = Path(__file__).parent / 'bin' / 'gifsicle.exe'
        if bundled.exists():
            return str(bundled)
    return None

GIFSICLE = _find_gifsicle()

# ── Helpers ────────────────────────────────────────────────────────────────────

def fext(filename): return Path(filename).suffix.lower()

def rbuf(f): return io.BytesIO(f.read())

def hex_rgb(h, d=(0,0,0)):
    try:
        h = h.lstrip('#')
        return tuple(int(h[i:i+2],16) for i in (0,2,4))
    except: return d

def get_font(size=36):
    for p in [
        "C:/Windows/Fonts/arial.ttf","C:/Windows/Fonts/calibri.ttf","C:/Windows/Fonts/verdana.ttf",
        "/Library/Fonts/Arial.ttf","/System/Library/Fonts/Helvetica.ttc",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
        "/usr/share/fonts/TTF/DejaVuSans.ttf",
    ]:
        if os.path.exists(p):
            try: return ImageFont.truetype(p, size)
            except: continue
    try: return ImageFont.load_default(size=size)
    except TypeError: return ImageFont.load_default()

def save_img(img, fmt, q=85):
    buf = io.BytesIO()
    fmt = fmt.upper().replace('JPG','JPEG')
    if fmt == 'JPEG':
        if img.mode not in ('RGB','L'): img = img.convert('RGB')
        img.save(buf,'JPEG',quality=q,optimize=True)
    elif fmt == 'PNG':
        img.save(buf,'PNG',optimize=True,compress_level=6)
    elif fmt == 'WEBP':
        if img.mode not in ('RGB','RGBA','L'): img = img.convert('RGB')
        img.save(buf,'WEBP',quality=q,method=6)
    elif fmt == 'GIF':
        if img.mode == 'RGBA': img = img.convert('P', palette=Image.ADAPTIVE)
        img.save(buf, 'GIF', optimize=True)
    elif fmt == 'BMP': img.save(buf,'BMP')
    elif fmt == 'TIFF': img.save(buf,'TIFF',compression='lzw')
    elif fmt == 'ICO':
        r = img.convert('RGBA') if img.mode!='RGBA' else img
        r.save(buf,'ICO',sizes=[(32,32),(64,64),(128,128)])
    else: img.save(buf,fmt)
    buf.seek(0); return buf

def compress_animated_gif(raw_bytes, q=85):
    """Compress animated GIF using gifsicle (all platforms) or PIL fallback (small GIFs only)."""
    src = Image.open(io.BytesIO(raw_bytes))
    n_frames = getattr(src, 'n_frames', 1)

    if GIFSICLE:
        # gifsicle handles both animated and static GIFs efficiently
        lossy  = int((100 - q) * 2)                          # 0-200
        colors = max(8, min(256, int(q / 100 * 248) + 8))    # 8-256
        tmp_in  = tempfile.mktemp(suffix='.gif')
        tmp_out = tempfile.mktemp(suffix='.gif')
        try:
            with open(tmp_in, 'wb') as fh:
                fh.write(raw_bytes)
            args = [GIFSICLE, '--optimize=3', f'--lossy={lossy}',
                    f'--colors={colors}', '-o', tmp_out, tmp_in]
            proc = subprocess.run(args, capture_output=True, timeout=300)
            if proc.returncode == 0 and os.path.exists(tmp_out):
                with open(tmp_out, 'rb') as fh:
                    compressed = fh.read()
                # Always return gifsicle result — it's always better than the original
                return compressed
        except Exception:
            pass
        finally:
            for p in (tmp_in, tmp_out):
                try: os.unlink(p)
                except: pass

    # PIL fallback — only usable for small animated GIFs
    if n_frames <= 1:
        return None  # let normal PIL path handle static GIFs
    w, h = src.size
    if n_frames * w * h > 50_000_000:
        # Too large for PIL; let the caller surface the gifsicle-not-found error
        return None
    n_colors = max(8, min(256, int(q / 100 * 248) + 8))
    frames, durations = [], []
    loop = src.info.get('loop', 0)
    src.seek(0)
    try:
        while True:
            frame = src.copy().quantize(colors=n_colors, dither=Image.Dither.NONE)
            frames.append(frame)
            durations.append(src.info.get('duration', 100))
            src.seek(src.tell() + 1)
    except EOFError:
        pass
    buf = io.BytesIO()
    frames[0].save(buf, 'GIF', save_all=True, append_images=frames[1:],
                   loop=loop, duration=durations, optimize=True)
    return buf.getvalue()

FMT_EXT = {'JPEG':'jpg','JPG':'jpg','PNG':'png','WEBP':'webp','GIF':'gif','BMP':'bmp','TIFF':'tiff','ICO':'ico'}

def parse_pages(s, total):
    pages = set()
    for p in s.split(','):
        p = p.strip()
        if '-' in p:
            a,b = p.split('-',1)
            try: pages.update(range(int(a)-1,int(b)))
            except: pass
        elif p.isdigit(): pages.add(int(p)-1)
    return sorted(x for x in pages if 0 <= x < total)

def make_zip(files):
    buf = io.BytesIO()
    with zipfile.ZipFile(buf,'w',zipfile.ZIP_DEFLATED) as zf:
        for name,data in files:
            zf.writestr(name, data.read() if isinstance(data,io.BytesIO) else data)
    buf.seek(0); return buf

def send_one_or_zip(results, zip_name):
    if len(results)==1:
        name,data = results[0]
        return send_file(io.BytesIO(data if isinstance(data,bytes) else data.read()),
                         download_name=name, as_attachment=True)
    return send_file(make_zip(results), download_name=zip_name, as_attachment=True)

def open_img(f): return ImageOps.exif_transpose(Image.open(rbuf(f)))

# ── Index ──────────────────────────────────────────────────────────────────────

@app.route('/')
def index(): return render_template('index.html')

# ── IMAGE TOOLS ────────────────────────────────────────────────────────────────

@app.route('/api/image/compress', methods=['POST'])
def image_compress():
    files = request.files.getlist('files')
    q   = int(request.form.get('quality',80))
    fmt = request.form.get('format','auto')
    results=[]; ot=ct=0
    for f in files:
        raw=f.read(); ot+=len(raw)
        e=fext(f.filename)
        fmt_map = {'.jpg':'JPEG','.jpeg':'JPEG','.png':'PNG','.webp':'WEBP','.gif':'GIF','.bmp':'BMP','.tiff':'TIFF','.tif':'TIFF','.ico':'ICO'}
        of = fmt if fmt!='auto' else fmt_map.get(e, 'JPEG')
        # preserve animation for GIFs when output format is still GIF
        if of.upper() == 'GIF':
            anim_data = compress_animated_gif(raw, q)
            if anim_data is not None:
                ct += len(anim_data)
                results.append((Path(f.filename).stem + '.gif', anim_data))
                continue
            # anim_data is None only when: static GIF (falls through to PIL below)
            # or large animated GIF with no gifsicle (surface error to user)
            src_check = Image.open(io.BytesIO(raw))
            if getattr(src_check, 'n_frames', 1) > 1 and not GIFSICLE:
                return jsonify(error=(
                    'Animated GIF compression requires gifsicle. '
                    'Install it: brew install gifsicle (macOS) or '
                    'sudo apt install gifsicle (Linux).'
                )), 422
        try: img=ImageOps.exif_transpose(Image.open(io.BytesIO(raw)))
        except: continue
        buf=save_img(img,of,q); data=buf.read(); ct+=len(data)
        results.append((Path(f.filename).stem+'.'+FMT_EXT.get(of.upper(),'jpg'), data))
    if not results: return jsonify(error='No valid images'),400
    resp=send_one_or_zip(results,'compressed_images.zip')
    resp.headers['X-Original-Size']=ot; resp.headers['X-Compressed-Size']=ct
    return resp

@app.route('/api/image/resize', methods=['POST'])
def image_resize():
    files=request.files.getlist('files')
    mode=request.form.get('mode','dimensions')
    w=request.form.get('width',''); h=request.form.get('height','')
    pct=float(request.form.get('percent',50))
    keep=request.form.get('keep_ratio','true')=='true'
    results=[]
    for f in files:
        try: img=open_img(f)
        except: continue
        ow,oh=img.size
        if mode=='percent':
            p=pct/100; img=img.resize((max(1,int(ow*p)),max(1,int(oh*p))),Image.LANCZOS)
        else:
            nw=int(w) if w else 0; nh=int(h) if h else 0
            if nw and nh:
                if keep: img.thumbnail((nw,nh),Image.LANCZOS)
                else: img=img.resize((nw,nh),Image.LANCZOS)
            elif nw: img=img.resize((nw,max(1,int(oh*nw/ow))),Image.LANCZOS)
            elif nh: img=img.resize((max(1,int(ow*nh/oh)),nh),Image.LANCZOS)
        e=fext(f.filename); of='PNG' if e=='.png' else 'WEBP' if e=='.webp' else 'JPEG'
        buf=save_img(img,of); results.append((f.filename,buf.read()))
    return send_one_or_zip(results,'resized_images.zip') if results else (jsonify(error='No valid images'),400)

@app.route('/api/image/crop', methods=['POST'])
def image_crop():
    files=request.files.getlist('files')
    l=int(request.form.get('left',0)); t=int(request.form.get('top',0))
    r=int(request.form.get('right',0)); b=int(request.form.get('bottom',0))
    results=[]
    for f in files:
        try: img=open_img(f)
        except: continue
        iw,ih=img.size
        box=(l,t,max(l+1,iw-r),max(t+1,ih-b)); img=img.crop(box)
        e=fext(f.filename); of='PNG' if e=='.png' else 'JPEG'
        buf=save_img(img,of); results.append((f.filename,buf.read()))
    return send_one_or_zip(results,'cropped_images.zip') if results else (jsonify(error='No valid images'),400)

@app.route('/api/image/rotate-flip', methods=['POST'])
def image_rotate_flip():
    files=request.files.getlist('files')
    deg=int(request.form.get('rotate',0))
    fh=request.form.get('flip_h','false')=='true'
    fv=request.form.get('flip_v','false')=='true'
    results=[]
    for f in files:
        try: img=open_img(f)
        except: continue
        if deg: img=img.rotate(-deg,expand=True)
        if fh: img=ImageOps.mirror(img)
        if fv: img=ImageOps.flip(img)
        e=fext(f.filename); of='PNG' if e=='.png' else 'JPEG'
        buf=save_img(img,of); results.append((f.filename,buf.read()))
    return send_one_or_zip(results,'rotated_images.zip') if results else (jsonify(error='No valid images'),400)

@app.route('/api/image/convert', methods=['POST'])
def image_convert():
    files=request.files.getlist('files')
    fmt=request.form.get('format','PNG').upper().replace('JPG','JPEG')
    q=int(request.form.get('quality',90))
    ne=FMT_EXT.get(fmt,'png')
    results=[]
    for f in files:
        try: img=open_img(f)
        except: continue
        buf=save_img(img,fmt,q); results.append((Path(f.filename).stem+'.'+ne,buf.read()))
    return send_one_or_zip(results,'converted_images.zip') if results else (jsonify(error='No valid images'),400)

@app.route('/api/image/grayscale', methods=['POST'])
def image_grayscale():
    files=request.files.getlist('files'); results=[]
    for f in files:
        try: img=open_img(f)
        except: continue
        img=ImageOps.grayscale(img)
        e=fext(f.filename); of='PNG' if e=='.png' else 'JPEG'
        buf=save_img(img,of); results.append((f.filename,buf.read()))
    return send_one_or_zip(results,'grayscale_images.zip') if results else (jsonify(error='No valid images'),400)

@app.route('/api/image/border', methods=['POST'])
def image_border():
    files=request.files.getlist('files')
    sz=int(request.form.get('size',20))
    rgb=hex_rgb(request.form.get('color','#ffffff'),(255,255,255))
    results=[]
    for f in files:
        try: img=open_img(f)
        except: continue
        img=ImageOps.expand(img,border=sz,fill=rgb)
        e=fext(f.filename); of='PNG' if e=='.png' else 'JPEG'
        buf=save_img(img,of); results.append((f.filename,buf.read()))
    return send_one_or_zip(results,'bordered_images.zip') if results else (jsonify(error='No valid images'),400)

@app.route('/api/image/add-text', methods=['POST'])
def image_add_text():
    files=request.files.getlist('files')
    text=request.form.get('text','Sample Text')
    pos=request.form.get('position','center')
    fs=int(request.form.get('font_size',48))
    rgb=hex_rgb(request.form.get('color','#ffffff'),(255,255,255))
    op=int(request.form.get('opacity',100))
    results=[]
    for f in files:
        try: img=open_img(f).convert('RGBA')
        except: continue
        ov=Image.new('RGBA',img.size,(0,0,0,0))
        draw=ImageDraw.Draw(ov); font=get_font(fs)
        try: bb=draw.textbbox((0,0),text,font=font); tw,th=bb[2]-bb[0],bb[3]-bb[1]
        except: tw,th=fs*len(text)//2,fs
        iw,ih=img.size; pad=20
        pts={'center':((iw-tw)//2,(ih-th)//2),'top-left':(pad,pad),
             'top-right':(iw-tw-pad,pad),'bottom-left':(pad,ih-th-pad),
             'bottom-center':((iw-tw)//2,ih-th-pad),'bottom-right':(iw-tw-pad,ih-th-pad)}
        x,y=pts.get(pos,((iw-tw)//2,(ih-th)//2))
        draw.text((x,y),text,font=font,fill=(*rgb,int(op/100*255)))
        img=Image.alpha_composite(img,ov).convert('RGB')
        e=fext(f.filename); of='PNG' if e=='.png' else 'JPEG'
        buf=save_img(img,of); results.append((f.filename,buf.read()))
    return send_one_or_zip(results,'text_images.zip') if results else (jsonify(error='No valid images'),400)

@app.route('/api/image/combine', methods=['POST'])
def image_combine():
    files=request.files.getlist('files')
    direction=request.form.get('direction','horizontal')
    bg=hex_rgb(request.form.get('bg','#ffffff'),(255,255,255))
    images=[]
    for f in files:
        try: images.append(open_img(f).convert('RGBA'))
        except: continue
    if not images: return jsonify(error='No valid images'),400
    import math
    if direction=='horizontal':
        h=max(i.height for i in images)
        imgs=[i.resize((max(1,int(i.width*h/i.height)),h),Image.LANCZOS) for i in images]
        canvas=Image.new('RGBA',(sum(i.width for i in imgs),h),(*bg,255))
        x=0
        for im in imgs: canvas.paste(im,(x,0),im); x+=im.width
    elif direction=='vertical':
        w=max(i.width for i in images)
        imgs=[i.resize((w,max(1,int(i.height*w/i.width))),Image.LANCZOS) for i in images]
        canvas=Image.new('RGBA',(w,sum(i.height for i in imgs)),(*bg,255))
        y=0
        for im in imgs: canvas.paste(im,(0,y),im); y+=im.height
    else:
        cols=math.ceil(math.sqrt(len(images))); rows=math.ceil(len(images)/cols)
        cw=max(i.width for i in images); ch=max(i.height for i in images)
        canvas=Image.new('RGBA',(cols*cw,rows*ch),(*bg,255))
        for idx,im in enumerate(images):
            r,c=divmod(idx,cols); canvas.paste(im,(c*cw,r*ch),im)
    buf=save_img(canvas.convert('RGB'),'PNG')
    return send_file(buf,download_name='combined.png',as_attachment=True)

@app.route('/api/image/split', methods=['POST'])
def image_split():
    f=request.files.get('file')
    cols=max(1,int(request.form.get('cols',2))); rows=max(1,int(request.form.get('rows',2)))
    try: img=open_img(f)
    except: return jsonify(error='Invalid image'),400
    iw,ih=img.size; cw,ch=iw//cols,ih//rows
    base=Path(f.filename).stem; pieces=[]
    for r in range(rows):
        for c in range(cols):
            box=(c*cw,r*ch,(c+1)*cw if c<cols-1 else iw,(r+1)*ch if r<rows-1 else ih)
            piece=img.crop(box); buf=save_img(piece,'PNG')
            pieces.append((f'{base}_r{r+1}_c{c+1}.png',buf.read()))
    return send_file(make_zip(pieces),download_name=f'{base}_split.zip',as_attachment=True)

@app.route('/api/image/watermark', methods=['POST'])
def image_watermark():
    files=request.files.getlist('files')
    text=request.form.get('text','WATERMARK')
    rgb=hex_rgb(request.form.get('color','#ffffff'),(255,255,255))
    op=int(request.form.get('opacity',50))
    fs=int(request.form.get('font_size',48))
    alpha=int(op/100*255); results=[]
    for f in files:
        try: img=open_img(f).convert('RGBA')
        except: continue
        iw,ih=img.size
        ov=Image.new('RGBA',(iw,ih),(0,0,0,0)); draw=ImageDraw.Draw(ov)
        font=get_font(fs)
        try: bb=draw.textbbox((0,0),text,font=font); tw,th=bb[2]-bb[0],bb[3]-bb[1]
        except: tw,th=fs*len(text)//2,fs
        step_x=tw+80; step_y=th+80
        for y in range(-th,ih+th,step_y):
            for x in range(-tw,iw+tw,step_x):
                draw.text((x,y),text,font=font,fill=(*rgb,alpha))
        ov=ov.rotate(-30); img=Image.alpha_composite(img,ov).convert('RGB')
        e=fext(f.filename); of='PNG' if e=='.png' else 'JPEG'
        buf=save_img(img,of); results.append((f.filename,buf.read()))
    return send_one_or_zip(results,'watermarked.zip') if results else (jsonify(error='No valid images'),400)

@app.route('/api/image/passport', methods=['POST'])
def image_passport():
    f = request.files.get('file') or request.files.get('files')
    if not f:
        return jsonify(error='No file uploaded'), 400

    bg_choice   = request.form.get('bg', 'white')
    size_choice = request.form.get('size', 'intl')

    SIZES = {
        'intl':   (413, 531),
        'pk':     (413, 531),
        'us':     (600, 600),
        'in':     (354, 472),
        'custom': None,
    }
    BG = {
        'white': (255, 255, 255),
        'blue':  (0, 173, 239),   # #00ADEF — standard passport blue
    }

    if size_choice == 'custom':
        try:
            cw_mm = float(request.form.get('custom_w', 35))
            ch_mm = float(request.form.get('custom_h', 45))
            if cw_mm <= 0 or ch_mm <= 0:
                raise ValueError
            W = int(round(cw_mm * 300 / 25.4))
            H = int(round(ch_mm * 300 / 25.4))
        except (ValueError, TypeError):
            return jsonify(error='Invalid custom dimensions'), 400
    else:
        W, H = SIZES.get(size_choice, SIZES['intl'])
    bg_rgb = BG.get(bg_choice, (255, 255, 255))

    try:
        raw = f.read()
        img_orig = ImageOps.exif_transpose(Image.open(io.BytesIO(raw)))
    except Exception:
        return jsonify(error='Cannot open image'), 400

    import cv2, numpy as np
    from PIL import ImageFilter

    # ── Step 1: face detection on original (before rembg) ──────────────────────
    img_rgb_arr = np.array(img_orig.convert('RGB'))
    gray = cv2.cvtColor(img_rgb_arr, cv2.COLOR_RGB2GRAY)
    cascade_path = cv2.data.haarcascades + 'haarcascade_frontalface_default.xml'
    face_cascade = cv2.CascadeClassifier(cascade_path)
    faces = face_cascade.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=4, minSize=(30, 30))
    if len(faces) == 0:
        faces = face_cascade.detectMultiScale(gray, scaleFactor=1.05, minNeighbors=3, minSize=(20, 20))

    ih_orig, iw_orig = img_rgb_arr.shape[:2]

    if len(faces) > 0:
        fx, fy, fw, fh = max(faces, key=lambda r: r[2] * r[3])
        face_cx = fx + fw // 2
        # Crop: a little above head, shoulders below; symmetric width around face center
        top    = max(0, fy - int(fh * 0.25))
        bottom = min(ih_orig, fy + int(fh * 3.0))
        half_w = max(fw, int(fw * 1.6))
        left   = max(0, face_cx - half_w)
        right  = min(iw_orig, face_cx + half_w)
        img_to_process = img_orig.crop((left, top, right, bottom))
    else:
        img_to_process = img_orig   # no face found — process whole image

    # ── Step 2: rembg on the face-cropped region (better quality, no blur) ─────
    try:
        from rembg import remove as rembg_remove, new_session as rembg_session
        session = rembg_session('u2net')
        img_rgba = rembg_remove(img_to_process.convert('RGBA'), session=session)
    except Exception:
        img_rgba = img_to_process.convert('RGBA')

    # ── Step 3: soften alpha edges for a natural, non-edited look ──────────────
    r_ch, g_ch, b_ch, a_ch = img_rgba.split()
    a_soft = a_ch.filter(ImageFilter.GaussianBlur(radius=1))
    img_rgba = Image.merge('RGBA', (r_ch, g_ch, b_ch, a_soft))

    # Trim transparent border
    bbox = a_soft.getbbox()
    if bbox:
        img_rgba = img_rgba.crop(bbox)

    # ── Step 4: scale with ~7% top margin so background shows above head ───────
    # Subject fills from y_top to ~97% of H; 7% headspace at top, ~3% at bottom
    iw, ih = img_rgba.size
    top_margin = int(H * 0.07)
    available_h = H - top_margin - int(H * 0.03)   # 90% of H for subject
    scale = available_h / ih
    if int(iw * scale) > W:                         # too wide — fit width instead
        scale = W / iw
    target_w = int(iw * scale)
    target_h = int(ih * scale)
    img_resized = img_rgba.resize((target_w, target_h), Image.LANCZOS)

    canvas = Image.new('RGBA', (W, H), bg_rgb + (255,))
    x = (W - target_w) // 2
    canvas.paste(img_resized, (x, top_margin), img_resized)

    out = canvas.convert('RGB')
    buf = io.BytesIO()
    out.save(buf, 'JPEG', quality=95, dpi=(300, 300))
    buf.seek(0)
    return send_file(buf, download_name=Path(f.filename).stem + '_passport.jpg', as_attachment=True)

# ── PDF TOOLS ──────────────────────────────────────────────────────────────────

@app.route('/api/pdf/compress', methods=['POST'])
def pdf_compress():
    f=request.files.get('file')
    if not f: return jsonify(error='No file'),400
    raw=f.read(); orig=len(raw)
    doc=fitz.open(stream=raw,filetype='pdf')
    buf=io.BytesIO()
    doc.save(buf,garbage=4,deflate=True,clean=True,deflate_images=True,deflate_fonts=True)
    doc.close(); buf.seek(0); data=buf.read()
    resp=send_file(io.BytesIO(data),download_name=f.filename,as_attachment=True)
    resp.headers['X-Original-Size']=orig; resp.headers['X-Compressed-Size']=len(data)
    return resp

@app.route('/api/pdf/merge', methods=['POST'])
def pdf_merge():
    files=request.files.getlist('files'); merged=fitz.open()
    for f in files:
        if fext(f.filename)!='.pdf': continue
        doc=fitz.open(stream=f.read(),filetype='pdf')
        merged.insert_pdf(doc); doc.close()
    if not merged.page_count: return jsonify(error='No valid PDFs'),400
    buf=io.BytesIO(); merged.save(buf,garbage=4,deflate=True); merged.close()
    buf.seek(0); return send_file(buf,download_name='merged.pdf',as_attachment=True)

@app.route('/api/pdf/split', methods=['POST'])
def pdf_split():
    f=request.files.get('file')
    mode=request.form.get('mode','single')
    pr=request.form.get('range','')
    every=int(request.form.get('every',1))
    doc=fitz.open(stream=f.read(),filetype='pdf')
    n=doc.page_count; base=Path(f.filename).stem; outputs=[]
    if mode=='single':
        for i in range(n):
            out=fitz.open(); out.insert_pdf(doc,from_page=i,to_page=i)
            buf=io.BytesIO(); out.save(buf); out.close(); buf.seek(0)
            outputs.append((f'{base}_p{i+1}.pdf',buf.read()))
    elif mode=='range':
        pages=parse_pages(pr,n)
        if pages:
            out=fitz.open()
            for p in pages: out.insert_pdf(doc,from_page=p,to_page=p)
            buf=io.BytesIO(); out.save(buf); out.close(); buf.seek(0)
            outputs.append((f'{base}_selection.pdf',buf.read()))
    else:
        for start in range(0,n,every):
            end=min(start+every-1,n-1)
            out=fitz.open(); out.insert_pdf(doc,from_page=start,to_page=end)
            buf=io.BytesIO(); out.save(buf); out.close(); buf.seek(0)
            outputs.append((f'{base}_{start+1}-{end+1}.pdf',buf.read()))
    doc.close()
    if not outputs: return jsonify(error='Nothing to split'),400
    return send_file(make_zip(outputs),download_name=f'{base}_split.zip',as_attachment=True)

@app.route('/api/pdf/to-images', methods=['POST'])
def pdf_to_images():
    f=request.files.get('file')
    dpi=int(request.form.get('dpi',150)); fmt=request.form.get('format','JPG').upper()
    doc=fitz.open(stream=f.read(),filetype='pdf')
    zoom=dpi/72; mat=fitz.Matrix(zoom,zoom)
    base=Path(f.filename).stem; outputs=[]
    for i,page in enumerate(doc):
        pix=page.get_pixmap(matrix=mat,alpha=False)
        if fmt=='PNG': data=pix.tobytes('png'); name=f'{base}_p{i+1}.png'
        else: data=pix.tobytes('jpeg',jpg_quality=90); name=f'{base}_p{i+1}.jpg'
        outputs.append((name,data))
    doc.close()
    return send_file(make_zip(outputs),download_name=f'{base}_images.zip',as_attachment=True)

@app.route('/api/pdf/from-images', methods=['POST'])
def pdf_from_images():
    files=request.files.getlist('files')
    ps=request.form.get('page_size','A4')
    sizes={'A4':(595,842),'Letter':(612,792),'A3':(842,1191),'A5':(420,595)}
    doc=fitz.open()
    for f in files:
        if fext(f.filename) not in IMG_EXTS: continue
        try: img=open_img(f)
        except: continue
        iw,ih=img.size
        if ps=='Original': pw,ph=iw*72/96,ih*72/96
        else:
            pw,ph=sizes.get(ps,(595,842))
            if iw>ih and pw<ph: pw,ph=ph,pw
        page=doc.new_page(width=pw,height=ph)
        buf=io.BytesIO()
        img.save(buf,'JPEG' if fext(f.filename) in('.jpg','.jpeg') else 'PNG',quality=95)
        buf.seek(0); page.insert_image(fitz.Rect(0,0,pw,ph),stream=buf.read())
    if not doc.page_count: return jsonify(error='No valid images'),400
    buf=io.BytesIO(); doc.save(buf); doc.close(); buf.seek(0)
    return send_file(buf,download_name='images.pdf',as_attachment=True)

@app.route('/api/pdf/rotate', methods=['POST'])
def pdf_rotate():
    f=request.files.get('file')
    angle=int(request.form.get('angle',90))
    pages_str=request.form.get('pages','all').strip().lower()
    doc=fitz.open(stream=f.read(),filetype='pdf'); n=doc.page_count
    if pages_str=='all': targets=list(range(n))
    elif pages_str=='odd': targets=list(range(0,n,2))
    elif pages_str=='even': targets=list(range(1,n,2))
    else: targets=parse_pages(pages_str,n)
    for i in targets: doc[i].set_rotation((doc[i].rotation+angle)%360)
    buf=io.BytesIO(); doc.save(buf,garbage=3,deflate=True); doc.close(); buf.seek(0)
    return send_file(buf,download_name=f.filename,as_attachment=True)

@app.route('/api/pdf/delete-pages', methods=['POST'])
def pdf_delete_pages():
    f=request.files.get('file')
    pages_str=request.form.get('pages','')
    doc=fitz.open(stream=f.read(),filetype='pdf')
    targets=parse_pages(pages_str,doc.page_count)
    for i in reversed(targets): doc.delete_page(i)
    if doc.page_count==0: return jsonify(error='Cannot delete all pages'),400
    buf=io.BytesIO(); doc.save(buf,garbage=4,deflate=True); doc.close(); buf.seek(0)
    return send_file(buf,download_name=f.filename,as_attachment=True)

@app.route('/api/pdf/extract-images', methods=['POST'])
def pdf_extract_images():
    f=request.files.get('file'); fmt=request.form.get('format','JPG').upper()
    doc=fitz.open(stream=f.read(),filetype='pdf')
    base=Path(f.filename).stem; outputs=[]; seen=set(); idx=0
    for page in doc:
        for img_info in page.get_images(full=True):
            xref=img_info[0]
            if xref in seen: continue
            seen.add(xref)
            try:
                bi=doc.extract_image(xref); data=bi['image']; ext_=bi['ext']
                if fmt=='PNG' and ext_!='png':
                    img=Image.open(io.BytesIO(data)); buf=save_img(img,'PNG'); data=buf.read(); ext_='png'
                elif fmt=='JPG' and ext_ not in('jpg','jpeg'):
                    img=Image.open(io.BytesIO(data)); buf=save_img(img,'JPEG'); data=buf.read(); ext_='jpg'
                outputs.append((f'{base}_img{idx+1}.{ext_}',data)); idx+=1
            except: continue
    doc.close()
    if not outputs: return jsonify(error='No images found in PDF'),400
    return send_file(make_zip(outputs),download_name=f'{base}_images.zip',as_attachment=True)

@app.route('/api/pdf/to-text', methods=['POST'])
def pdf_to_text():
    f=request.files.get('file')
    doc=fitz.open(stream=f.read(),filetype='pdf')
    n=doc.page_count; text=''
    for i,page in enumerate(doc):
        text+=f'--- Page {i+1} ---\n{page.get_text()}\n\n'
    doc.close()
    return jsonify(text=text,pages=n)

@app.route('/api/pdf/watermark', methods=['POST'])
def pdf_watermark():
    f=request.files.get('file')
    text=request.form.get('text','CONFIDENTIAL')
    rgb=tuple(c/255 for c in hex_rgb(request.form.get('color','#808080'),(128,128,128)))
    fs=int(request.form.get('font_size',48))
    doc=fitz.open(stream=f.read(),filetype='pdf')
    for page in doc:
        pw,ph=page.rect.width,page.rect.height
        cx=pw*0.15; cy=ph*0.5
        page.insert_text(fitz.Point(cx,cy),text,fontsize=fs,color=rgb,rotate=45)
    buf=io.BytesIO(); doc.save(buf,garbage=3,deflate=True); doc.close(); buf.seek(0)
    return send_file(buf,download_name=f.filename,as_attachment=True)

# ── FILE CONVERSION ────────────────────────────────────────────────────────────

@app.route('/api/file/csv-to-json', methods=['POST'])
def csv_to_json():
    f=request.files.get('file')
    content=f.read().decode('utf-8-sig')
    rows=list(csv.DictReader(io.StringIO(content)))
    out=json.dumps(rows,indent=2,ensure_ascii=False)
    return send_file(io.BytesIO(out.encode()),download_name=Path(f.filename).stem+'.json',as_attachment=True)

@app.route('/api/file/json-to-csv', methods=['POST'])
def json_to_csv():
    f=request.files.get('file')
    data=json.loads(f.read().decode('utf-8'))
    if not isinstance(data,list) or not data: return jsonify(error='JSON must be an array of objects'),400
    buf=io.StringIO(); w=csv.DictWriter(buf,fieldnames=data[0].keys()); w.writeheader(); w.writerows(data)
    return send_file(io.BytesIO(buf.getvalue().encode()),download_name=Path(f.filename).stem+'.csv',as_attachment=True)

@app.route('/api/file/csv-to-excel', methods=['POST'])
def csv_to_excel():
    f=request.files.get('file')
    content=f.read().decode('utf-8-sig')
    wb=openpyxl.Workbook(); ws=wb.active
    for row in csv.reader(io.StringIO(content)): ws.append(row)
    buf=io.BytesIO(); wb.save(buf); buf.seek(0)
    return send_file(buf,download_name=Path(f.filename).stem+'.xlsx',as_attachment=True)

@app.route('/api/file/excel-to-csv', methods=['POST'])
def excel_to_csv():
    f=request.files.get('file')
    wb=openpyxl.load_workbook(rbuf(f),data_only=True); ws=wb.active
    buf=io.StringIO(); w=csv.writer(buf)
    for row in ws.iter_rows(values_only=True): w.writerow(['' if v is None else v for v in row])
    return send_file(io.BytesIO(buf.getvalue().encode()),download_name=Path(f.filename).stem+'.csv',as_attachment=True)

def _d2x(parent,data):
    if isinstance(data,dict):
        for k,v in data.items():
            c=ET.SubElement(parent,str(k).replace(' ','_')); _d2x(c,v)
    elif isinstance(data,list):
        for item in data: c=ET.SubElement(parent,'item'); _d2x(c,item)
    else: parent.text=str(data) if data is not None else ''

@app.route('/api/file/json-to-xml', methods=['POST'])
def json_to_xml():
    f=request.files.get('file'); root_name=request.form.get('root','root')
    data=json.loads(f.read().decode('utf-8'))
    root=ET.Element(root_name); _d2x(root,data)
    try: ET.indent(root,space='  ')
    except AttributeError: pass
    buf=io.BytesIO(); ET.ElementTree(root).write(buf,encoding='utf-8',xml_declaration=True); buf.seek(0)
    return send_file(buf,download_name=Path(f.filename).stem+'.xml',as_attachment=True)

def _x2d(elem):
    result={}
    for child in elem:
        val=_x2d(child) if len(child) else (child.text or '')
        tag=child.tag
        if tag in result:
            if not isinstance(result[tag],list): result[tag]=[result[tag]]
            result[tag].append(val)
        else: result[tag]=val
    return result or (elem.text or '')

@app.route('/api/file/xml-to-json', methods=['POST'])
def xml_to_json():
    f=request.files.get('file')
    tree=ET.parse(io.BytesIO(f.read())); root=tree.getroot()
    data={root.tag:_x2d(root)}; out=json.dumps(data,indent=2,ensure_ascii=False)
    return send_file(io.BytesIO(out.encode()),download_name=Path(f.filename).stem+'.json',as_attachment=True)

# ── Errors + Main ──────────────────────────────────────────────────────────────

@app.errorhandler(413)
def too_large(e): return jsonify(error='File too large. Max 300 MB.'),413

if __name__=='__main__':
    def find_port(start=5000):
        for p in range(start,start+100):
            with socket.socket() as s:
                try: s.bind(('127.0.0.1',p)); return p
                except: continue
        return start
    port=find_port(); url=f'http://localhost:{port}'
    print(f'\n  FileKit  →  {url}\n  Ctrl+C to quit\n')
    threading.Timer(1.2,lambda:webbrowser.open(url)).start()
    app.run(host='127.0.0.1',port=port,debug=False,threaded=True)
