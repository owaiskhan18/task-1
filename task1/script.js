const IMAGES = [
  { id: 1015, cat: 'nature', caption: 'Emerald lake at dawn' },
  { id: 1011, cat: 'people', caption: 'Portrait in soft light' },
  { id: 1003, cat: 'city', caption: 'City skyline at blue hour' },
  { id: 1024, cat: 'animals', caption: 'Majestic eagle in flight' },
  { id: 1039, cat: 'nature', caption: 'Forest trail after rain' },
  { id: 1040, cat: 'city', caption: 'Street with neon reflections' },
  { id: 1069, cat: 'animals', caption: 'Curious fox in the snow' },
  { id: 1074, cat: 'people', caption: 'Traveler with a map' },
  { id: 1084, cat: 'nature', caption: 'Golden desert dunes' },
  { id: 1080, cat: 'city', caption: 'Old town alley' },
  { id: 106,  cat: 'animals', caption: 'Gentle giant by the sea' },
  { id: 111,  cat: 'people', caption: 'Friends at a festival' }
];

const galleryEl = document.getElementById('gallery');
const searchEl  = document.getElementById('search');
const fxEl      = document.getElementById('fx');

let currentCat = 'all';
let currentIndex = 0;

function thumbUrl(id){ return `https://picsum.photos/id/${id}/600/420`; }
function largeUrl(id){ return `https://picsum.photos/id/${id}/1200/800`; }

function renderGallery(){
  const q = (searchEl.value || '').trim().toLowerCase();
  const filtered = IMAGES.filter(img =>
    (currentCat === 'all' || img.cat === currentCat) &&
    (q === '' || img.caption.toLowerCase().includes(q))
  );

  galleryEl.innerHTML = '';

  filtered.forEach((img, i) => {
    const card = document.createElement('article');
    card.className = 'card';

    const thumb = document.createElement('div');
    thumb.className = 'thumb';
    const image = document.createElement('img');
    image.src = thumbUrl(img.id);
    thumb.appendChild(image);

    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    overlay.textContent = img.caption;

    card.appendChild(thumb);
    card.appendChild(overlay);
    card.addEventListener('click', ()=> openLightbox(filtered,i));

    galleryEl.appendChild(card);
  });
}

Array.from(document.querySelectorAll('.btn.cat')).forEach(btn => {
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.btn.cat').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    currentCat = btn.dataset.cat;
    renderGallery();
  });
});

searchEl.addEventListener('input', renderGallery);

fxEl.addEventListener('change', ()=>{
  galleryEl.className = `gallery filter-${fxEl.value}`;
  lbImg.parentElement.className = `lb-media filter-${fxEl.value}`;
});

const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbCaption = document.getElementById('lbCaption');
const btnPrev = document.getElementById('btnPrev');
const btnNext = document.getElementById('btnNext');
const btnClose = document.getElementById('btnClose');

let currentList = [];

function openLightbox(list, index){
  currentList = list;
  currentIndex = index;
  showIndex(index);
  lb.classList.add('open');
}

function showIndex(i){
  if(!currentList.length) return;
  currentIndex = (i+currentList.length)%currentList.length;
  const img = currentList[currentIndex];
  lbImg.src = largeUrl(img.id);
  lbCaption.textContent = `${img.caption} • ${img.cat}`;
}

function closeLightbox(){ lb.classList.remove('open'); }

btnPrev.onclick = ()=> showIndex(currentIndex-1);
btnNext.onclick = ()=> showIndex(currentIndex+1);
btnClose.onclick = closeLightbox;
lb.onclick = (e)=>{ if(e.target===lb) closeLightbox(); };
window.addEventListener('keydown', e=>{
  if(!lb.classList.contains('open')) return;
  if(e.key==='Escape') closeLightbox();
  if(e.key==='ArrowLeft') showIndex(currentIndex-1);
  if(e.key==='ArrowRight') showIndex(currentIndex+1);
});

renderGallery();
