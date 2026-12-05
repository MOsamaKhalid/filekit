'use strict';

// ── SVG icon library ──────────────────────────────────────────────────────────
const I = {
  compress: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/><polyline points="8 10 12 14 16 10"/><line x1="12" y1="14" x2="12" y2="3"/></svg>`,
  resize:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="13" height="13" rx="2"/><path d="M19 10h2v11H10v-2"/><polyline points="16 3 21 3 21 8"/></svg>`,
  crop:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2v14a2 2 0 0 0 2 2h14M18 22V8a2 2 0 0 0-2-2H2"/></svg>`,
  rotate:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`,
  convert:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>`,
  bw:       `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 0 1 0 20" fill="currentColor"/></svg>`,
  border:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="2"/><rect x="6" y="6" width="12" height="12" rx="1"/></svg>`,
  text:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>`,
  combine:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="9" height="18" rx="2"/><rect x="13" y="3" width="9" height="18" rx="2"/></svg>`,
  split:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="9" height="8" rx="1"/><rect x="13" y="3" width="9" height="8" rx="1"/><rect x="2" y="13" width="9" height="8" rx="1"/><rect x="13" y="13" width="9" height="8" rx="1"/></svg>`,
  wm:       `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  pdf:      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  merge:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 6H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/><path d="M16 6h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-3"/><line x1="12" y1="2" x2="12" y2="22"/></svg>`,
  scissors: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>`,
  img2pdf:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="10" height="8" rx="1"/><path d="M12 11H20a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4"/><polyline points="2 15 7 10 10 13"/></svg>`,
  del:      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="13" x2="15" y2="13"/></svg>`,
  extract:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><polyline points="8 15 12 19 16 15"/><line x1="12" y1="10" x2="12" y2="19"/></svg>`,
  txt:      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`,
  file:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/></svg>`,
  passport: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="2" width="18" height="20" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M7 20c0-2.8 2.2-5 5-5s5 2.2 5 5"/></svg>`,
};

// ── Tool definitions ──────────────────────────────────────────────────────────
const TOOLS = [
  // ─ IMAGES ─
  { id:'compress-image',    cat:'image', color:'#6366f1', icon:I.compress, name:'Compress Image',
    desc:'Reduce file size while keeping great quality', accept:'image/*', multi:true,
    endpoint:'/api/image/compress', savings:true,
    settings:[
      {t:'range',  id:'quality', label:'Quality', min:1, max:100, val:80, sfx:'%'},
      {t:'select', id:'format',  label:'Output Format', opts:[{v:'auto',l:'Auto'},{v:'jpg',l:'JPEG'},{v:'png',l:'PNG'},{v:'webp',l:'WebP'}]},
    ]},
  { id:'resize-image',      cat:'image', color:'#8b5cf6', icon:I.resize, name:'Resize Image',
    desc:'Change dimensions or scale by percentage', accept:'image/*', multi:true,
    endpoint:'/api/image/resize',
    settings:[
      {t:'radio',  id:'mode',      label:'Mode',      opts:[{v:'dimensions',l:'By dimensions'},{v:'percent',l:'By percentage'}], val:'dimensions'},
      {t:'number', id:'width',     label:'Width (px)',  ph:'e.g. 1920', dep:{id:'mode',v:'dimensions'}},
      {t:'number', id:'height',    label:'Height (px)', ph:'e.g. 1080', dep:{id:'mode',v:'dimensions'}},
      {t:'toggle', id:'keep_ratio',label:'Keep aspect ratio', val:true,  dep:{id:'mode',v:'dimensions'}},
      {t:'number', id:'percent',   label:'Scale %',     val:50, min:1, max:500, dep:{id:'mode',v:'percent'}},
    ]},
  { id:'crop-image',        cat:'image', color:'#ec4899', icon:I.crop, name:'Crop Image',
    desc:'Remove edges or unwanted areas from images', accept:'image/*', multi:true,
    endpoint:'/api/image/crop',
    settings:[
      {t:'number', id:'left',   label:'Left (px)',   val:0, min:0},
      {t:'number', id:'top',    label:'Top (px)',    val:0, min:0},
      {t:'number', id:'right',  label:'Right (px)',  val:0, min:0},
      {t:'number', id:'bottom', label:'Bottom (px)', val:0, min:0},
    ]},
  { id:'rotate-flip',       cat:'image', color:'#f59e0b', icon:I.rotate, name:'Rotate & Flip',
    desc:'Rotate or mirror images in any direction', accept:'image/*', multi:true,
    endpoint:'/api/image/rotate-flip',
    settings:[
      {t:'select', id:'rotate', label:'Rotation', opts:[{v:0,l:'No rotation'},{v:90,l:'90° clockwise'},{v:180,l:'180°'},{v:270,l:'270° clockwise (90° CCW)'}]},
      {t:'toggle', id:'flip_h', label:'Flip horizontal', val:false},
      {t:'toggle', id:'flip_v', label:'Flip vertical',   val:false},
    ]},
  { id:'convert-image',     cat:'image', color:'#10b981', icon:I.convert, name:'Convert Image',
    desc:'Convert between JPG, PNG, WebP, GIF, BMP, TIFF, ICO', accept:'image/*', multi:true,
    endpoint:'/api/image/convert',
    settings:[
      {t:'select', id:'format', label:'Convert to', opts:[{v:'JPG',l:'JPG'},{v:'PNG',l:'PNG'},{v:'WEBP',l:'WebP'},{v:'GIF',l:'GIF'},{v:'BMP',l:'BMP'},{v:'TIFF',l:'TIFF'},{v:'ICO',l:'ICO'}]},
      {t:'range',  id:'quality',label:'Quality', min:1, max:100, val:90, sfx:'%'},
    ]},
  { id:'grayscale',         cat:'image', color:'#64748b', icon:I.bw, name:'Black & White',
    desc:'Convert images to grayscale / black and white', accept:'image/*', multi:true,
    endpoint:'/api/image/grayscale', settings:[]},
  { id:'add-border',        cat:'image', color:'#14b8a6', icon:I.border, name:'Add Border',
    desc:'Add a solid color border around images', accept:'image/*', multi:true,
    endpoint:'/api/image/border',
    settings:[
      {t:'number', id:'size',  label:'Border size (px)', val:20, min:1, max:500},
      {t:'color',  id:'color', label:'Border color',      val:'#ffffff'},
    ]},
  { id:'add-text',          cat:'image', color:'#f97316', icon:I.text, name:'Add Text to Image',
    desc:'Overlay custom text at any position', accept:'image/*', multi:true,
    endpoint:'/api/image/add-text',
    settings:[
      {t:'textarea',id:'text',     label:'Text',      val:'Sample Text', full:true},
      {t:'select',  id:'position', label:'Position',  opts:[{v:'center',l:'Center'},{v:'top-left',l:'Top Left'},{v:'top-right',l:'Top Right'},{v:'bottom-left',l:'Bottom Left'},{v:'bottom-center',l:'Bottom Center'},{v:'bottom-right',l:'Bottom Right'}]},
      {t:'range',   id:'font_size',label:'Font size', min:8, max:200, val:48, sfx:'px'},
      {t:'color',   id:'color',    label:'Text color',val:'#ffffff'},
      {t:'range',   id:'opacity',  label:'Opacity',   min:1, max:100, val:100, sfx:'%'},
    ]},
  { id:'combine-images',    cat:'image', color:'#3b82f6', icon:I.combine, name:'Combine Images',
    desc:'Merge images side by side, stacked, or in a grid', accept:'image/*', multi:true,
    endpoint:'/api/image/combine',
    settings:[
      {t:'select', id:'direction', label:'Layout', opts:[{v:'horizontal',l:'Side by side'},{v:'vertical',l:'Stacked vertically'},{v:'grid',l:'Auto grid'}]},
      {t:'color',  id:'bg',        label:'Background color', val:'#ffffff'},
    ]},
  { id:'split-image',       cat:'image', color:'#a855f7', icon:I.split, name:'Image Splitter',
    desc:'Split one image into a grid of equal pieces', accept:'image/*', multi:false,
    endpoint:'/api/image/split',
    settings:[
      {t:'number', id:'cols', label:'Columns', val:2, min:2, max:10},
      {t:'number', id:'rows', label:'Rows',    val:2, min:2, max:10},
    ]},
  { id:'watermark-image',   cat:'image', color:'#06b6d4', icon:I.wm, name:'Add Watermark',
    desc:'Add a tiled diagonal text watermark', accept:'image/*', multi:true,
    endpoint:'/api/image/watermark',
    settings:[
      {t:'text',  id:'text',     label:'Watermark text', val:'© Your Name', full:true},
      {t:'range', id:'font_size',label:'Font size', min:8, max:200, val:48, sfx:'px'},
      {t:'color', id:'color',    label:'Color', val:'#ffffff'},
      {t:'range', id:'opacity',  label:'Opacity', min:1, max:100, val:50, sfx:'%'},
    ]},
  { id:'passport-photo',    cat:'image', color:'#0ea5e9', icon:I.passport, name:'Passport Size Photo',
    desc:'Resize any photo to passport dimensions with white or blue background', accept:'image/*', multi:false,
    endpoint:'/api/image/passport',
    settings:[
      {t:'note',   text:'📸 For best results: face the camera straight on, keep a neutral expression, eyes open & clearly visible, with a plain background.'},
      {t:'select', id:'size', label:'Standard size', opts:[
        {v:'intl',   l:'35×45 mm — International / EU / UK'},
        {v:'pk',     l:'35×45 mm — Pakistan (NADRA)'},
        {v:'us',     l:'2×2 inch — USA / Canada'},
        {v:'in',     l:'30×40 mm — India'},
        {v:'custom', l:'Custom size…'},
      ]},
      {t:'number', id:'custom_w', label:'Width (mm)',  val:35, min:5, max:500, dep:{id:'size', v:'custom'}},
      {t:'number', id:'custom_h', label:'Height (mm)', val:45, min:5, max:500, dep:{id:'size', v:'custom'}},
      {t:'radio',  id:'bg',  label:'Background', opts:[{v:'white',l:'White'},{v:'blue',l:'Blue'}], val:'white'},
      {t:'radio',  id:'fit', label:'Fill mode',  opts:[{v:'fill',l:'Crop to fill (recommended)'},{v:'fit',l:'Fit with border'}], val:'fill'},
    ]},

  // ─ PDF ─
  { id:'compress-pdf',      cat:'pdf', color:'#ef4444', icon:I.pdf, name:'Compress PDF',
    desc:'Reduce PDF size without losing content', accept:'.pdf', multi:false,
    endpoint:'/api/pdf/compress', savings:true, settings:[]},
  { id:'merge-pdfs',        cat:'pdf', color:'#dc2626', icon:I.merge, name:'Merge PDFs',
    desc:'Combine multiple PDF files into one', accept:'.pdf', multi:true,
    endpoint:'/api/pdf/merge', settings:[]},
  { id:'split-pdf',         cat:'pdf', color:'#b91c1c', icon:I.scissors, name:'Split PDF',
    desc:'Split a PDF into pages or custom ranges', accept:'.pdf', multi:false,
    endpoint:'/api/pdf/split',
    settings:[
      {t:'select', id:'mode',  label:'Split mode', opts:[{v:'single',l:'Every page → separate PDF'},{v:'range',l:'Extract specific pages'},{v:'every',l:'Every N pages'}]},
      {t:'text',   id:'range', label:'Page range (e.g. 1-3,5,7)', val:'', ph:'1-3,5,7-10', dep:{id:'mode',v:'range'}},
      {t:'number', id:'every', label:'Pages per file', val:1, min:1, dep:{id:'mode',v:'every'}},
    ]},
  { id:'pdf-to-images',     cat:'pdf', color:'#c2410c', icon:I.extract, name:'PDF to Images',
    desc:'Convert each PDF page to JPG or PNG', accept:'.pdf', multi:false,
    endpoint:'/api/pdf/to-images',
    settings:[
      {t:'select', id:'dpi',    label:'Resolution', opts:[{v:72,l:'72 dpi (screen)'},{v:96,l:'96 dpi'},{v:150,l:'150 dpi (balanced)'},{v:300,l:'300 dpi (print)'}], val:150},
      {t:'select', id:'format', label:'Format', opts:[{v:'JPG',l:'JPG'},{v:'PNG',l:'PNG'}]},
    ]},
  { id:'images-to-pdf',     cat:'pdf', color:'#d97706', icon:I.img2pdf, name:'Images to PDF',
    desc:'Combine multiple images into a PDF file', accept:'image/*', multi:true,
    endpoint:'/api/pdf/from-images',
    settings:[
      {t:'select', id:'page_size', label:'Page size', opts:[{v:'A4',l:'A4'},{v:'Letter',l:'Letter'},{v:'A3',l:'A3'},{v:'A5',l:'A5'},{v:'Original',l:'Same as image'}]},
    ]},
  { id:'rotate-pdf',        cat:'pdf', color:'#7c3aed', icon:I.rotate, name:'Rotate PDF',
    desc:'Rotate all or specific pages in a PDF', accept:'.pdf', multi:false,
    endpoint:'/api/pdf/rotate',
    settings:[
      {t:'select', id:'angle', label:'Rotation', opts:[{v:90,l:'90° clockwise'},{v:180,l:'180°'},{v:270,l:'270° clockwise'}]},
      {t:'text',   id:'pages', label:'Pages (all / odd / even / 1,3,5-7)', val:'all'},
    ]},
  { id:'delete-pages',      cat:'pdf', color:'#be185d', icon:I.del, name:'Delete PDF Pages',
    desc:'Remove specific pages from a PDF', accept:'.pdf', multi:false,
    endpoint:'/api/pdf/delete-pages',
    settings:[
      {t:'text', id:'pages', label:'Pages to delete (e.g. 1,3,5-7)', val:'', ph:'e.g. 1,3,5-7', full:true},
    ]},
  { id:'extract-images',    cat:'pdf', color:'#0891b2', icon:I.extract, name:'Extract Images from PDF',
    desc:'Pull all embedded images out of a PDF', accept:'.pdf', multi:false,
    endpoint:'/api/pdf/extract-images',
    settings:[
      {t:'select', id:'format', label:'Output format', opts:[{v:'JPG',l:'JPG'},{v:'PNG',l:'PNG'}]},
    ]},
  { id:'pdf-to-text',       cat:'pdf', color:'#059669', icon:I.txt, name:'PDF to Text',
    desc:'Extract all text content from a PDF file', accept:'.pdf', multi:false,
    endpoint:'/api/pdf/to-text', isText:true, settings:[]},
  { id:'watermark-pdf',     cat:'pdf', color:'#4f46e5', icon:I.wm, name:'Add Watermark to PDF',
    desc:'Stamp a text watermark on every PDF page', accept:'.pdf', multi:false,
    endpoint:'/api/pdf/watermark',
    settings:[
      {t:'text',  id:'text',     label:'Watermark text', val:'CONFIDENTIAL', full:true},
      {t:'range', id:'font_size',label:'Font size', min:12, max:120, val:48, sfx:'px'},
      {t:'color', id:'color',    label:'Color', val:'#808080'},
    ]},

  // ─ FILE CONVERSION ─
  { id:'csv-to-json',  cat:'file', color:'#16a34a', icon:I.file, name:'CSV to JSON',
    desc:'Convert CSV spreadsheets to JSON format', accept:'.csv', multi:false,
    endpoint:'/api/file/csv-to-json', settings:[]},
  { id:'json-to-csv',  cat:'file', color:'#15803d', icon:I.file, name:'JSON to CSV',
    desc:'Convert JSON arrays to CSV spreadsheet', accept:'.json', multi:false,
    endpoint:'/api/file/json-to-csv', settings:[]},
  { id:'csv-to-excel', cat:'file', color:'#166534', icon:I.file, name:'CSV to Excel',
    desc:'Convert CSV files to Excel (.xlsx) format', accept:'.csv', multi:false,
    endpoint:'/api/file/csv-to-excel', settings:[]},
  { id:'excel-to-csv', cat:'file', color:'#14532d', icon:I.file, name:'Excel to CSV',
    desc:'Convert Excel (.xlsx) files to CSV', accept:'.xlsx,.xls', multi:false,
    endpoint:'/api/file/excel-to-csv', settings:[]},
  { id:'json-to-xml',  cat:'file', color:'#0e7490', icon:I.file, name:'JSON to XML',
    desc:'Convert JSON data to XML format', accept:'.json', multi:false,
    endpoint:'/api/file/json-to-xml',
    settings:[{t:'text', id:'root', label:'Root element name', val:'root'}]},
  { id:'xml-to-json',  cat:'file', color:'#155e75', icon:I.file, name:'XML to JSON',
    desc:'Convert XML data to JSON format', accept:'.xml', multi:false,
    endpoint:'/api/file/xml-to-json', settings:[]},
];

// ── State ─────────────────────────────────────────────────────────────────────
let currentTool = null;
let selectedFiles = [];
let lastBlob = null, lastFilename = '';

// ── Init ──────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  loadTheme();
  renderCounts();
  renderGrid('all');

  document.getElementById('catTabs').addEventListener('click', e => {
    const btn = e.target.closest('.cat-tab');
    if (!btn) return;
    document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    renderGrid(btn.dataset.cat);
  });

  document.getElementById('searchInput').addEventListener('input', e => {
    const q = e.target.value.trim().toLowerCase();
    const cat = document.querySelector('.cat-tab.active').dataset.cat;
    renderGrid(cat, q);
  });

  document.getElementById('logoLink').addEventListener('click', e => { e.preventDefault(); backToMain(); });
  document.getElementById('backBtn').addEventListener('click', backToMain);
  document.getElementById('themeBtn').addEventListener('click', toggleTheme);
  document.getElementById('processBtn').addEventListener('click', processFiles);
  setupDropZone();
});

// ── Theme ─────────────────────────────────────────────────────────────────────
function loadTheme() {
  const t = localStorage.getItem('fk-theme') || 'light';
  applyTheme(t);
}
function toggleTheme() {
  const cur = document.documentElement.dataset.theme;
  applyTheme(cur === 'dark' ? 'light' : 'dark');
}
function applyTheme(t) {
  document.documentElement.dataset.theme = t;
  localStorage.setItem('fk-theme', t);
  document.querySelector('.icon-sun').style.display  = t === 'dark'  ? 'none' : '';
  document.querySelector('.icon-moon').style.display = t === 'light' ? 'none' : '';
}

// ── Grid ──────────────────────────────────────────────────────────────────────
function renderCounts() {
  const cats = ['all','image','pdf','file'];
  cats.forEach(c => {
    const el = document.getElementById('cnt-' + c);
    if (el) el.textContent = c === 'all' ? TOOLS.length : TOOLS.filter(t => t.cat === c).length;
  });
}

function renderGrid(cat, q = '') {
  const grid = document.getElementById('toolsGrid');
  let list = cat === 'all' ? TOOLS : TOOLS.filter(t => t.cat === cat);
  if (q) list = list.filter(t => t.name.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q));

  if (!list.length) {
    grid.innerHTML = `<div class="no-results"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="48" height="48"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><p>No tools found for "<strong>${esc(q)}</strong>"</p></div>`;
    return;
  }

  grid.innerHTML = list.map(t => `
    <div class="tool-card" data-id="${t.id}" role="button" tabindex="0" style="--tool-color:${t.color}">
      <div class="tool-icon">${t.icon}</div>
      <div class="tool-info">
        <div class="tool-name">${t.name}</div>
        <div class="tool-desc">${t.desc}</div>
      </div>
      <div class="tool-arr">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="15" height="15"><polyline points="9 18 15 12 9 6"/></svg>
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('.tool-card').forEach(card => {
    card.addEventListener('click', () => openTool(card.dataset.id));
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openTool(card.dataset.id); });
  });
}

// ── Open / close tool ─────────────────────────────────────────────────────────
function openTool(id) {
  currentTool = TOOLS.find(t => t.id === id);
  if (!currentTool) return;
  selectedFiles = [];

  const mv = document.getElementById('mainView');
  const tp = document.getElementById('toolPanel');

  mv.classList.add('slide-out');
  setTimeout(() => {
    mv.classList.add('hidden');
    mv.classList.remove('slide-out');
    tp.classList.remove('hidden');
    tp.classList.add('slide-in');
    setTimeout(() => tp.classList.remove('slide-in'), 220);
    buildPanel();
  }, 180);
}

function backToMain() {
  const mv = document.getElementById('mainView');
  const tp = document.getElementById('toolPanel');
  tp.classList.add('hidden');
  mv.classList.remove('hidden');
  currentTool = null; selectedFiles = [];
  document.getElementById('resultsWrap').classList.add('hidden');
  document.getElementById('fileList').innerHTML = '';
}

function buildPanel() {
  const t = currentTool;
  document.getElementById('panelTitle').textContent = t.name;
  document.getElementById('panelDesc').textContent = t.desc;

  const icon = document.getElementById('panelIcon');
  icon.style.cssText = `background:color-mix(in srgb,${t.color} 15%,transparent);color:${t.color}`;
  icon.innerHTML = t.icon;

  const fi = document.getElementById('fileInput');
  fi.accept = t.accept;
  fi.multiple = t.multi;

  document.getElementById('dzHint').textContent = acceptHint(t.accept) + (t.multi ? ' · Multiple files allowed' : '');
  document.getElementById('fileList').innerHTML = '';
  document.getElementById('resultsWrap').classList.add('hidden');
  document.getElementById('processBtn').disabled = true;
  document.getElementById('processBtnText').textContent = 'Process Files';

  buildSettings();
}

function acceptHint(a) {
  if (a === 'image/*') return 'JPG, PNG, WebP, GIF, BMP, TIFF, ICO';
  if (a === '.pdf') return 'PDF files only';
  return a.replace(/\./g, '').toUpperCase().split(',').join(', ');
}

// ── Settings ──────────────────────────────────────────────────────────────────
function buildSettings() {
  const wrap = document.getElementById('settingsWrap');
  const t = currentTool;
  if (!t.settings.length) { wrap.innerHTML = ''; return; }

  wrap.innerHTML = `<div class="settings-title">Options</div><div class="settings-grid" id="sgrid"></div>`;
  const grid = document.getElementById('sgrid');
  t.settings.forEach(s => grid.appendChild(makeSetting(s)));
  attachSettingListeners();
}

function makeSetting(s) {
  const div = document.createElement('div');
  div.className = 'setting-row' + (s.full ? ' setting-full' : '');
  div.dataset.settingId = s.id;
  if (s.dep) {
    div.dataset.dep = s.dep.id;
    div.dataset.depVal = s.dep.v;
    checkDepVisibility(div, s.dep);
  }

  if (s.t === 'note') {
    div.className = 'setting-row setting-full setting-note';
    div.innerHTML = `<div class="note-box">${s.text}</div>`;
    return div;
  }
  if (s.t === 'range') {
    div.innerHTML = `
      <label for="s_${s.id}">${s.label} <span class="setting-val" id="sv_${s.id}">${s.val || 50}${s.sfx||''}</span></label>
      <input type="range" id="s_${s.id}" min="${s.min||1}" max="${s.max||100}" value="${s.val||50}">`;
  } else if (s.t === 'select') {
    const opts = s.opts.map(o => `<option value="${o.v}"${o.v==s.val?'selected':''}>${o.l}</option>`).join('');
    div.innerHTML = `<label for="s_${s.id}">${s.label}</label><select id="s_${s.id}">${opts}</select>`;
  } else if (s.t === 'number') {
    div.innerHTML = `<label for="s_${s.id}">${s.label}</label>
      <input type="number" id="s_${s.id}" value="${s.val||''}" min="${s.min||0}" max="${s.max||99999}" placeholder="${s.ph||''}">`;
  } else if (s.t === 'text') {
    div.innerHTML = `<label for="s_${s.id}">${s.label}</label>
      <input type="text" id="s_${s.id}" value="${esc(s.val||'')}" placeholder="${esc(s.ph||'')}">`;
  } else if (s.t === 'textarea') {
    div.innerHTML = `<label for="s_${s.id}">${s.label}</label>
      <textarea id="s_${s.id}" rows="3">${esc(s.val||'')}</textarea>`;
  } else if (s.t === 'color') {
    div.innerHTML = `<label>${s.label}</label>
      <div class="color-row">
        <input type="color" id="s_${s.id}" value="${s.val||'#000000'}">
        <span class="color-hex" id="ch_${s.id}">${s.val||'#000000'}</span>
      </div>`;
  } else if (s.t === 'toggle') {
    div.innerHTML = `<div class="toggle-row">
      <label class="toggle-switch"><input type="checkbox" id="s_${s.id}"${s.val?' checked':''}><span class="toggle-slider"></span></label>
      <span class="toggle-label">${s.label}</span>
    </div>`;
  } else if (s.t === 'radio') {
    const opts = s.opts.map(o => `
      <label class="radio-opt">
        <input type="radio" name="s_${s.id}" value="${o.v}"${o.v==s.val?' checked':''}> ${o.l}
      </label>`).join('');
    div.innerHTML = `<label>${s.label}</label><div class="radio-group">${opts}</div>`;
  }
  return div;
}

function checkDepVisibility(div, dep) {
  const ctrl = document.getElementById('s_' + dep.id) || document.querySelector(`[name="s_${dep.id}"]:checked`);
  const val = ctrl ? ctrl.value : '';
  div.style.display = (val == dep.v || !ctrl) ? '' : 'none';
}

function attachSettingListeners() {
  document.querySelectorAll('#sgrid input[type="range"]').forEach(el => {
    const id = el.id.replace('s_','');
    const sv = document.getElementById('sv_' + id);
    const sfx = currentTool.settings.find(s => s.id === id)?.sfx || '';
    el.addEventListener('input', () => { if(sv) sv.textContent = el.value + sfx; });
  });
  document.querySelectorAll('#sgrid input[type="color"]').forEach(el => {
    const id = el.id.replace('s_','');
    el.addEventListener('input', () => {
      const hex = document.getElementById('ch_' + id);
      if (hex) hex.textContent = el.value;
    });
  });
  // Dep visibility updates
  document.querySelectorAll('#sgrid input[type="radio"], #sgrid select').forEach(el => {
    el.addEventListener('change', () => updateDepVisible());
  });
}

function updateDepVisible() {
  document.querySelectorAll('#sgrid .setting-row[data-dep]').forEach(div => {
    const dep = div.dataset.dep; const depVal = div.dataset.depVal;
    const ctrl = document.querySelector(`#sgrid [name="s_${dep}"]:checked`) ||
                 document.querySelector(`#sgrid #s_${dep}`);
    if (ctrl) div.style.display = (ctrl.value == depVal) ? '' : 'none';
  });
}

function getSettingValues() {
  const vals = {};
  currentTool.settings.forEach(s => {
    const el = document.getElementById('s_' + s.id) || document.querySelector(`[name="s_${s.id}"]:checked`);
    if (!el) return;
    if (s.t === 'toggle') vals[s.id] = el.checked ? 'true' : 'false';
    else vals[s.id] = el.value;
  });
  return vals;
}

// ── Drop zone & files ─────────────────────────────────────────────────────────
function setupDropZone() {
  const dz = document.getElementById('dropZone');
  const fi = document.getElementById('fileInput');

  dz.addEventListener('click', () => fi.click());
  dz.addEventListener('keydown', e => { if (e.key==='Enter'||e.key===' ') fi.click(); });
  fi.addEventListener('change', () => addFiles(fi.files));

  dz.addEventListener('dragenter', e => { e.preventDefault(); dz.classList.add('drag-over'); });
  dz.addEventListener('dragover',  e => { e.preventDefault(); dz.classList.add('drag-over'); });
  dz.addEventListener('dragleave', e => { if (!dz.contains(e.relatedTarget)) dz.classList.remove('drag-over'); });
  dz.addEventListener('drop', e => {
    e.preventDefault(); dz.classList.remove('drag-over');
    addFiles(e.dataTransfer.files);
  });
}

function addFiles(fileList) {
  if (!fileList || !fileList.length) return;
  if (!currentTool.multi) {
    selectedFiles = [fileList[0]];
  } else {
    for (const f of fileList) selectedFiles.push(f);
  }
  renderFileList();
  document.getElementById('processBtn').disabled = selectedFiles.length === 0;
  document.getElementById('resultsWrap').classList.add('hidden');
}

function removeFile(idx) {
  selectedFiles.splice(idx, 1);
  renderFileList();
  document.getElementById('processBtn').disabled = selectedFiles.length === 0;
}

function renderFileList() {
  const list = document.getElementById('fileList');
  if (!selectedFiles.length) { list.innerHTML = ''; return; }

  list.innerHTML = selectedFiles.map((f, i) => {
    const isImg = f.type.startsWith('image/');
    const thumb = isImg
      ? `<div class="file-thumb"><img src="${URL.createObjectURL(f)}" alt=""></div>`
      : `<div class="file-thumb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="20" height="20"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg></div>`;
    return `<div class="file-item">
      ${thumb}
      <div class="file-info">
        <div class="file-name">${esc(f.name)}</div>
        <div class="file-size">${fmtSize(f.size)}</div>
      </div>
      <button class="file-remove" onclick="removeFile(${i})" title="Remove">×</button>
    </div>`;
  }).join('');
}

// ── Process ───────────────────────────────────────────────────────────────────
async function processFiles() {
  if (!selectedFiles.length || !currentTool) return;

  const btn = document.getElementById('processBtn');
  const lbl = document.getElementById('processBtnText');
  const spin = document.getElementById('spinIcon');
  const procIcon = document.querySelector('.process-icon');

  btn.disabled = true;
  lbl.textContent = 'Processing…';
  procIcon.classList.add('hidden');
  spin.classList.remove('hidden');

  const fd = new FormData();
  const key = currentTool.multi ? 'files' : 'file';
  selectedFiles.forEach(f => fd.append(key, f));
  const vals = getSettingValues();
  Object.entries(vals).forEach(([k,v]) => fd.append(k, v));

  try {
    const res = await fetch(currentTool.endpoint, { method:'POST', body:fd });

    if (!res.ok) {
      let msg = 'Processing failed';
      try { const j = await res.json(); msg = j.error || msg; } catch {}
      throw new Error(msg);
    }

    if (currentTool.isText) {
      const j = await res.json();
      showTextResult(j.text, j.pages);
    } else {
      const orig = parseInt(res.headers.get('X-Original-Size') || '0');
      const comp = parseInt(res.headers.get('X-Compressed-Size') || '0');
      const disp = res.headers.get('Content-Disposition') || '';
      const fnMatch = disp.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/);
      lastFilename = fnMatch ? fnMatch[1].replace(/['"]/g,'') : 'download';
      lastBlob = await res.blob();
      showFileResult(orig, comp);
    }

  } catch (err) {
    showToast(err.message, true);
  } finally {
    btn.disabled = false;
    lbl.textContent = 'Process Files';
    procIcon.classList.remove('hidden');
    spin.classList.add('hidden');
  }
}

// ── Results ───────────────────────────────────────────────────────────────────
function showFileResult(orig, comp) {
  const wrap = document.getElementById('resultsWrap');

  let savingsHtml = '';
  if (currentTool.savings && orig && comp) {
    const saved = ((orig - comp) / orig * 100).toFixed(1);
    const smaller = comp < orig;
    const sign = smaller ? `−${saved}%` : `+${Math.abs(saved)}%`;
    const badgeColor = smaller ? 'var(--success)' : 'var(--warn)';
    const badgeBg = smaller
      ? 'color-mix(in srgb,var(--success) 15%,transparent)'
      : 'color-mix(in srgb,var(--warn) 15%,transparent)';
    savingsHtml = `<div class="savings-row">
      <span class="savings-from">${fmtSize(orig)}</span>
      <span class="savings-arr">→</span>
      <span class="savings-to">${fmtSize(comp)}</span>
      <span class="savings-badge" style="color:${badgeColor};background:${badgeBg}">${sign}${smaller?' saved':''}</span>
    </div>`;
  }

  wrap.innerHTML = `
    <div class="results-header">
      <div class="results-check">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="16" height="16"><polyline points="20 6 9 17 4 12"/></svg>
      </div>
      <div class="results-title">Done! Your file is ready.</div>
    </div>
    ${savingsHtml}
    <div class="results-actions">
      <button class="btn-dl" id="dlBtn">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="16" height="16"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        Download
      </button>
      <button class="btn-again" onclick="resetPanel()">Process Another</button>
    </div>`;

  document.getElementById('dlBtn').addEventListener('click', () => dlBlob(lastBlob, lastFilename));
  wrap.classList.remove('hidden');
  wrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function showTextResult(text, pages) {
  const wrap = document.getElementById('resultsWrap');
  wrap.innerHTML = `
    <div class="results-header">
      <div class="results-check">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="16" height="16"><polyline points="20 6 9 17 4 12"/></svg>
      </div>
      <div class="results-title">Text extracted from ${pages} page${pages!==1?'s':''}.</div>
    </div>
    <div class="text-result" id="textResult">${esc(text)}</div>
    <div class="results-actions">
      <button class="btn-dl" onclick="dlText()">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="16" height="16"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        Download .txt
      </button>
      <button class="btn-copy" onclick="copyText()">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="16" height="16"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
        Copy Text
      </button>
      <button class="btn-again" onclick="resetPanel()">Try Another</button>
    </div>`;

  lastBlob = new Blob([text], {type:'text/plain'});
  lastFilename = selectedFiles[0]?.name.replace(/\.pdf$/i,'') + '.txt';
  wrap.classList.remove('hidden');
  wrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function resetPanel() {
  selectedFiles = [];
  renderFileList();
  document.getElementById('processBtn').disabled = true;
  document.getElementById('resultsWrap').classList.add('hidden');
  document.getElementById('fileInput').value = '';
}

function dlBlob(blob, name) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = name;
  document.body.appendChild(a); a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function dlText() { dlBlob(lastBlob, lastFilename); }

function copyText() {
  const el = document.getElementById('textResult');
  if (!el) return;
  navigator.clipboard.writeText(el.textContent).then(() => showToast('Text copied to clipboard!'));
}

// ── Toast ─────────────────────────────────────────────────────────────────────
function showToast(msg, isError = false) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast show' + (isError ? ' error' : '');
  clearTimeout(t._tid);
  t._tid = setTimeout(() => { t.className = 'toast'; }, 3200);
}

// ── Utilities ─────────────────────────────────────────────────────────────────
function fmtSize(b) {
  if (!b) return '—';
  if (b < 1024) return b + ' B';
  if (b < 1048576) return (b/1024).toFixed(1) + ' KB';
  return (b/1048576).toFixed(2) + ' MB';
}

function esc(s) {
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
