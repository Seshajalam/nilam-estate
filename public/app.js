let tamil=localStorage.lang==='ta';
const t=(en,ta)=>tamil?ta:en;
const app=document.querySelector('#app'),lang=document.querySelector('#lang');
const params=new URLSearchParams(location.search);
const val=k=>params.get(k)||'';
const district=i=>t(districts[i],districtTamil[i]);
const category=v=>v==='house'?t('Houses & Villas','வீடுகள் மற்றும் வில்லாக்கள்'):t('Plots','வீட்டு மனைகள்');
const money=v=>v==null?t("Price on request","விலை அறிய தொடர்பு கொள்ளவும்"):'₹'+(v/100000)+' '+t('lakh','லட்சம்');
const place=p=>p.town?t(...p.town)+' · '+district(p.district):district(p.district);
const area=p=>!p.size?'':p.size.toLocaleString('en-IN')+' '+t('sq ft','சதுர அடி');
const cover=p=>p.photos[0]||'/'+p.type+'.svg';
const sample=()=>t('Sample specifications','மாதிரி விவரங்கள்');
const rupees=value=>'₹'+value.toLocaleString('en-IN');
function specifications(p) {
 if (p.type==='plot') {
  const setting=p.setting==='rural'?t('Rural','கிராமப்புறம்'):t('City','நகர்ப்புறம்');
  return setting+' · '+area(p)+' × '+rupees(plotRates[p.setting])+'/'+t('sq ft','சதுர அடி');
 }
 return p.bedrooms+' '+t('BHK','பிஎச்கே')+' · '+area(p)+' '+t('built-up area','கட்டிடப் பரப்பளவு');
}
function roomDescription(p) {
 const baths=p.bathrooms===1?'bathroom':'bathrooms';
 return t(
  `This ${area(p)} home has ${p.bedrooms} bedrooms, ${p.halls} hall, ${p.kitchens} kitchen, and ${p.bathrooms} ${baths}.`,
  `இந்த ${area(p)} வீட்டில் ${p.bedrooms} படுக்கையறைகள், ${p.halls} வரவேற்பறை, ${p.kitchens} சமையலறை மற்றும் ${p.bathrooms} ${p.bathrooms===1?'குளியலறை':'குளியலறைகள்'} உள்ளன.`
 );
}
function listingPrice(p) {
 return p.type==='plot'?t('Total','மொத்தம்')+' '+rupees(p.price):money(p.price);
}
function select(key,label,options){return '<select aria-label="'+label+'" data-key="'+key+'"><option value="">'+label+'</option>'+options.map(([v,n])=>'<option value="'+v+'" '+(val(key)===String(v)?'selected':'')+'>'+n+'</option>').join('')+'</select>'}
function listingCard(p,heading='h2'){
 const facts = [specifications(p), ...p.details.map(pair=>t(...pair))];
 return `<article class="card"><div class="scene"><img loading="lazy" data-type="${p.type}" src="${cover(p)}" alt=""><span class="tag">${sample()}</span></div>
  <div class="info"><p class="meta">${place(p)}</p><${heading}>${t(...p.name)}</${heading}>
  ${p.description ? `<p>${t(...p.description)}</p>` : ''}
  <strong>${listingPrice(p)}</strong>${facts.length?`<p>${facts.join(' · ')}</p>`:''}
  <a class="btn primary" href="/property/${p.slug}">${t('View property details','சொத்து விவரங்களைப் பார்க்க')} ↗</a></div></article>`;
}
const heroPhotos = [
 'villa-feature', 'vellore-layout-1',
 'ranipet-villa-2', 'plot-cover',
 'tirupathur-villa-1', 'tirupathur-layout-1',
 'tiruvannamalai-villa-1', 'tiruvannamalai-layout-1'
];
let slideIndex = 0;
let playing = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let slideTimer;

function slideUrl(){return '/media/' + heroPhotos[slideIndex] + '.webp'}
function slideLabel(){return (slideIndex % 2 ? t('Plot','மனை') : t('House','வீடு')) + ' · ' + (slideIndex + 1) + ' / ' + heroPhotos.length}
function playLabel(){return playing ? t('Pause','இடைநிறுத்து') : t('Play','தொடங்கு')}
function moveSlide(step){
 slideIndex = (slideIndex + step + heroPhotos.length) % heroPhotos.length;
 document.querySelector('#hero-photo').src = slideUrl();
 document.querySelector('#slide-count').textContent = slideLabel();
}
function scheduleSlides(){
 clearInterval(slideTimer);
 if(playing && !document.hidden && document.querySelector('#hero-photo')){
  slideTimer = setInterval(()=>moveSlide(1), 5500);
 }
}
document.addEventListener('visibilitychange', scheduleSlides);

// One villa and one layout from each district.
const featured = districts.flatMap((_, districtIndex) =>
 ['house','plot'].map(type => listings.find(p => p.district === districtIndex && p.type === type)).filter(Boolean)
);
let featureIndex = 0;
let featurePlaying = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let featureTimer;
function featuredSlide(){
 const p = featured[featureIndex];
 return `<a class="featured-link" href="/property/${p.slug}">
  <img loading="lazy" data-type="${p.type}" src="${cover(p)}" alt="">
  <div class="featured-caption"><span>${sample()} · ${district(p.district)}</span>
   <h3>${t(...p.name)}</h3><p>${specifications(p)}</p><span>${listingPrice(p)} &nbsp; ↗</span></div></a>`;
}
function moveFeature(step){
 featureIndex = (featureIndex + step + featured.length) % featured.length;
 document.querySelector('#featured-slide').innerHTML = featuredSlide();
 document.querySelector('#featured-count').textContent = (featureIndex+1)+' / '+featured.length;
}
function scheduleFeature(){
 clearInterval(featureTimer);
 if(featurePlaying && !document.hidden && document.querySelector('#featured-slide')){
  featureTimer = setInterval(()=>{
   const section = document.querySelector('#featured');
   const bounds = section.getBoundingClientRect();
   if(bounds.top < window.innerHeight && bounds.bottom > 0 && !section.querySelector('.featured-link:focus')) moveFeature(1);
  }, 5500);
 }
}
document.addEventListener('visibilitychange', scheduleFeature);

const homeShows = {};
for(const type of ['plot','house']){
 homeShows[type]={items:[],index:0,playing:!window.matchMedia('(prefers-reduced-motion: reduce)').matches};
}
function homeSaleSection(type,visible){
 const show=homeShows[type];
 const current=show.items[show.index];
 show.items=visible.filter(p=>p.type===type);
 show.index=Math.max(0,show.items.indexOf(current));
 if(!show.items.length)return '';
 const title=type==='plot'?t('Plots for Sale','விற்பனைக்கு வீட்டு மனைகள்'):t('Houses & Villas for Sale','விற்பனைக்கு வீடுகள் மற்றும் வில்லாக்கள்');
 return `<section class="home-sale" data-sale="${type}">
  <div class="featured-heading"><h3>${title}</h3>
  ${show.items.length>1?`<div class="slide-controls"><span class="sale-count">${show.index+1} / ${show.items.length}</span>
   <button data-sale-action="prev" aria-label="${t('Previous property','முந்தைய சொத்து')}">←</button>
   <button data-sale-action="toggle">${show.playing?t('Pause','இடைநிறுத்து'):t('Play','தொடங்கு')}</button>
   <button data-sale-action="next" aria-label="${t('Next property','அடுத்த சொத்து')}">→</button></div>`:''}</div>
  <div class="sale-slide">${listingCard(show.items[show.index],'h4')}</div></section>`;
}
function moveSale(section,step){
 const show=homeShows[section.dataset.sale];
 show.index=(show.index+step+show.items.length)%show.items.length;
 section.querySelector('.sale-slide').innerHTML=listingCard(show.items[show.index],'h4');
 section.querySelector('.sale-count').textContent=(show.index+1)+' / '+show.items.length;
}
let saleTimer;
function scheduleSales(){
 clearInterval(saleTimer);
 if(document.hidden || !document.querySelector('.home-sale'))return;
 saleTimer=setInterval(()=>{
  for(const section of document.querySelectorAll('.home-sale')){
   const show=homeShows[section.dataset.sale];
   const bounds=section.getBoundingClientRect();
   if(show.playing && show.items.length>1 && bounds.top<window.innerHeight && bounds.bottom>0 && !section.contains(document.activeElement))moveSale(section,1);
  }
 },6500);
}
document.addEventListener('visibilitychange',scheduleSales);
function catalogue(type){
 const selectedType=type || val('category');
 const visible=listings.filter(p=>(!selectedType || p.type===selectedType) &&
  (!val('district') || String(p.district)===val('district')) &&
  (!val('budget') || (p.price!=null && p.price<=Number(val('budget')))));
 const choices = [['', t('All districts','அனைத்து மாவட்டங்கள்')], ...districts.map((_,i)=>[String(i),district(i)])];
 const districtButtons = choices.map(([key,label]) =>
  `<button data-district="${key}" aria-pressed="${val('district')===key}">${label}</button>`
 ).join('');
 const results=type?visible.map(p=>listingCard(p)).join(''):['plot','house'].map(kind=>homeSaleSection(kind,visible)).join('');
 return `<section id="properties" class="catalogue">
   ${type?`<h1>${category(type)}</h1>`:`<h2>${t('Explore properties','சொத்துகளைப் பாருங்கள்')}</h2>`}
   <div class="districts" role="group" aria-label="${t('District','மாவட்டம்')}">${districtButtons}</div>
   <div class="filters">
    ${type?'':select('category',t('Property type','சொத்து வகை'),['house','plot'].map(kind=>[kind,category(kind)]))}
    ${select('budget',t('Any budget','அனைத்து விலைகள்'),[2500000,5000000,10000000].map(v=>[v,'≤ '+money(v)]))}
   </div>
   <div class="${type?'grid':'sale-list'}">${results||`<div class="empty"><p>${t('No properties match these filters.','இந்தத் தேர்வுகளுக்குப் பொருந்தும் சொத்துகள் இல்லை.')}</p><a class="btn" href="${type?categoryPath(type):'/#properties'}">${t('Reset filters','அனைத்துத் தேர்வுகளையும் நீக்குக')}</a></div>`}</div>
  </section>`;
}
function home(){
 app.innerHTML = `<section class="hero estate-banner">
   <img id="hero-photo" src="${slideUrl()}" fetchpriority="high" alt="">
   <div class="banner-content">
    <h1>${t('Villas and residential plots in Vellore and beyond','வேலூர் மற்றும் சுற்றியுள்ள மாவட்டங்களில் வில்லாக்கள் மற்றும் வீட்டு மனைகள்')}</h1>
    <div class="actions">
     <a class="banner-link" href="/plots">${t('Explore Plots','மனைகளைப் பார்க்க')} <span aria-hidden="true">↗</span></a>
     <a class="banner-link outline" href="/villas">${t('Explore Villas','வில்லாக்களைப் பார்க்க')} <span aria-hidden="true">↗</span></a>
    </div>
   </div>
   <div class="slide-controls" role="group" aria-label="${t('Property slideshow','சொத்து படத் தொகுப்பு')}">
    <span id="slide-count">${slideLabel()}</span>
    <button type="button" data-slide="prev" aria-label="${t('Previous photo','முந்தைய படம்')}">←</button>
    <button type="button" data-slide="toggle">${playLabel()}</button>
    <button type="button" data-slide="next" aria-label="${t('Next photo','அடுத்த படம்')}">→</button>
   </div>
  </section>
  ${catalogue()}
  <section class="featured" id="featured" aria-labelledby="featured-title">
   <div class="featured-heading"><h2 id="featured-title">${t('Featured villas and plots','தேர்ந்தெடுக்கப்பட்ட வில்லாக்கள் மற்றும் மனைகள்')}</h2>
    <div class="slide-controls">
     <span id="featured-count">${featureIndex+1} / ${featured.length}</span>
     <button data-feature="prev" aria-label="${t('Previous property','முந்தைய சொத்து')}">←</button>
     <button data-feature="toggle">${featurePlaying?t('Pause','இடைநிறுத்து'):t('Play','தொடங்கு')}</button>
     <button data-feature="next" aria-label="${t('Next property','அடுத்த சொத்து')}">→</button>
    </div>
   </div>
   <div id="featured-slide">${featuredSlide()}</div>
  </section>`;
 scheduleSlides();
 scheduleFeature();
 scheduleSales();
 document.querySelector('#contact').hidden=false;
 document.querySelector('#contact-heading').hidden=true;
 document.querySelector('#visit-request').hidden=true;
}
function detail(p){
 const selected=val('plot')||p.plots?.[0]||'';
 const url=location.origin+location.pathname;
 const msg=t('I am interested in ','இந்தச் சொத்தைப் பற்றி அறிய விரும்புகிறேன்: ')+t(...p.name)+', '+place(p)+' '+selected+' '+url;
 const digits=whatsappNumber.replace(/\D/g,'');
 const ready=/^(?:91)?[6-9]\d{9}$/.test(digits);
 app.innerHTML=`<article class="detail"><a href="${categoryPath(p.type)}">← ${category(p.type)}</a><p class="eyebrow">${sample()} · ${category(p.type)}</p><h1>${t(...p.name)}</h1><p>${place(p)}</p>
  ${p.description ? `<p>${t(...p.description)}</p>` : ''}<img class="cover" data-type="${p.type}" src="${cover(p)}" alt=""><h2>${listingPrice(p)}</h2><p>${specifications(p)}</p>${p.type==='house'?`<p>${roomDescription(p)}</p>`:''}${p.details.length?`<p>${p.details.map(d=>t(...d)).join(' · ')}</p>`:''}${p.plots?'<label>'+t('Select plot','மனையைத் தேர்ந்தெடுக்கவும்')+' <select data-key="plot">'+p.plots.map(s=>'<option '+(s===selected?'selected':'')+'>'+s+'</option>').join('')+'</select></label>':''}<div class="gallery">${p.photos.slice(1).map(src=>'<img loading="lazy" src="'+src+'" alt="">').join('')}${p.video?'<video controls preload="none" src="'+p.video+'"></video>':''}${p.layout?'<a target="_blank" rel="noopener" href="'+p.layout+'">'+t('Open layout plan','மனை வரைபடத்தைத் திறக்கவும்')+'</a>':''}</div><div class="contact">${ready?'<a class="btn primary" href="https://wa.me/91'+digits.slice(-10)+'?text='+encodeURIComponent(msg)+'">'+t('Enquire on WhatsApp','WhatsApp மூலம் விசாரிக்கவும்')+'</a>':'<button disabled>'+t('Enquire on WhatsApp','WhatsApp மூலம் விசாரிக்கவும்')+'</button><small> '+t('Preview · Contact number pending','முன்னோட்டம் · தொடர்பு எண் விரைவில்')+'</small>'}</div></article>`;
}
const menuLinks = Array.from(document.querySelectorAll('#menu a'), link => ({
 link, english: link.textContent
}));
function renderNavigation() {
 for (const {link, english} of menuLinks) link.textContent = t(english, link.dataset.ta);
 document.querySelector('#contact-title').textContent = t('Ask about a property or arrange a site visit.', 'சொத்து விவரங்களைக் கேட்க அல்லது நேரில் பார்வையிட எங்களைத் தொடர்பு கொள்ளுங்கள்.');
 document.querySelector('#phone-label').textContent = t('Mobile', 'கைபேசி');
 document.querySelector('#email-label').textContent = t('Email', 'மின்னஞ்சல்');
 const phone = document.querySelector('#contact-phone');
 phone.textContent = '+91 ' + whatsappNumber;
 phone.href = 'tel:+91' + whatsappNumber;
 const email = document.querySelector('#contact-email');
 email.textContent = contactEmail;
 email.href = 'mailto:' + contactEmail;
 const floatingChat = document.querySelector('#whatsapp-float');
 floatingChat.hidden = true;
 const channel = document.querySelector('#contact-channel');
 const digits = whatsappNumber.replace(/\D/g, '');
 if (/^(?:91)?[6-9]\d{9}$/.test(digits)) {
  const link = document.createElement('a');
  link.className = 'btn primary';
  link.href = 'https://wa.me/91' + digits.slice(-10) + '?text=' + encodeURIComponent(t('Hello, I would like to enquire about a property or arrange a site visit.', 'வணக்கம், சொத்து விவரங்களையும் நேரில் பார்வையிடும் வாய்ப்பையும் அறிய விரும்புகிறேன்.'));
  link.textContent = t('Contact us on WhatsApp', 'WhatsApp மூலம் தொடர்பு கொள்ளவும்');
  channel.replaceChildren(link);
  const enquiry = t('Hi, I would like a real estate website like this. Could you share the details?', 'வணக்கம், எனக்கும் இதுபோன்ற ஒரு ரியல் எஸ்டேட் இணையதளம் வேண்டும். விவரங்களைப் பகிர முடியுமா?');
  const chatUrl = new URL(link.href);
  chatUrl.searchParams.set('text', enquiry);
  floatingChat.href = chatUrl.href;
  floatingChat.title = t('Enquire about a website on WhatsApp', 'இணையதளம் குறித்து WhatsApp மூலம் விசாரிக்கவும்');
  floatingChat.setAttribute('aria-label', floatingChat.title);
  floatingChat.hidden = false;
 } else {
  channel.textContent = t('WhatsApp contact details coming soon.', 'WhatsApp தொடர்பு விவரங்கள் விரைவில்.');
 }
}
function categoryPath(type){return type==='plot'?'/plots':'/villas'}
function render(){
 const path=location.pathname.replace(/\/$/,'') || '/';
 const legacy=val('type');
 if(path==='/' && (legacy==='plot' || legacy==='house')){
  params.delete('type');
  location.replace(categoryPath(legacy)+(params.size?'?'+params:''));
  return;
 }
 renderNavigation();
 document.documentElement.lang=t('en','ta');
 lang.textContent=t('English / தமிழ்','தமிழ் / English');
 const property=path.startsWith('/property/') && listings.find(p=>path==='/property/'+p.slug);
 let active=path;
 let title;
 if(property){
  active=categoryPath(property.type);
  title=t(...property.name);
  detail(property);
 }else if(path==='/plots' || path==='/villas'){
  const type=path==='/plots'?'plot':'house';
  title=category(type);
  app.innerHTML=catalogue(type);
 }else if(path==='/contact'){
  title=t('Contact','தொடர்பு');
  const contact=document.querySelector('#contact');
  app.append(contact);
  contact.hidden=false;
  document.querySelector('#contact-heading').textContent=title;
  document.querySelector('#visit-request').textContent=t('Request a site visit','நேரில் பார்வையிட முன்பதிவு செய்யவும்');
 }else if(path==='/' || path==='/index.html'){
  active='/';
  title=t('Homes & Land','வீடுகள் மற்றும் மனைகள்');
  home();
 }else{
  title=t('Property not found','சொத்து கிடைக்கவில்லை');
  app.textContent=title;
 }
 document.title=title+' | Nilam Estates';
 for(const {link} of menuLinks){
  if(link.pathname===active)link.setAttribute('aria-current',property?'location':'page');
  else link.removeAttribute('aria-current');
 }
}
function filter(key,value){if(value)params.set(key,value);else params.delete(key);history.replaceState(null,'',location.pathname+(params.size?'?'+params:''));render()}
lang.onclick=()=>{tamil=!tamil;localStorage.lang=t('en','ta');render();document.dispatchEvent(new Event('site-language-change'))};
app.onchange=e=>{if(e.target.dataset.key)filter(e.target.dataset.key,e.target.value)};
app.onclick=e=>{
 const saleControl=e.target.closest('[data-sale-action]');
 if(saleControl){
  const section=saleControl.closest('[data-sale]');
  const show=homeShows[section.dataset.sale];
  if(saleControl.dataset.saleAction==='toggle'){
   show.playing=!show.playing;
   saleControl.textContent=show.playing?t('Pause','இடைநிறுத்து'):t('Play','தொடங்கு');
  }else moveSale(section,saleControl.dataset.saleAction==='next'?1:-1);
  return;
 }
 const featureControl=e.target.closest('[data-feature]');
 if(featureControl){
  if(featureControl.dataset.feature==='toggle'){
   featurePlaying=!featurePlaying;
   featureControl.textContent=featurePlaying?t('Pause','இடைநிறுத்து'):t('Play','தொடங்கு');
  }else{
   moveFeature(featureControl.dataset.feature==='next'?1:-1);
  }
  scheduleFeature();
  return;
 }
 const control=e.target.closest('[data-slide]');
 if(control){
  if(control.dataset.slide==='toggle'){
   playing=!playing;
   control.textContent=playLabel();
  }else{
   moveSlide(control.dataset.slide==='next'?1:-1);
  }
  scheduleSlides();
  return;
 }
 const button=e.target.closest('[data-district]');
 if(button){
  filter('district',button.dataset.district);
  document.querySelector('.districts [aria-pressed="true"]').focus({preventScroll:true});
 }
};
app.addEventListener('error',e=>{if(e.target.tagName==='IMG'&&!e.target.dataset.failed){e.target.dataset.failed='1';e.target.src=e.target.dataset.type==='plot'?'/plot.svg':'/house.svg'}},true);
render();

