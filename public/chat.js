(() => {
 const byId = id => document.getElementById(id);
 const panel = byId('property-chat');
 const launcher = byId('chat-launch');
 const history = byId('chat-history');
 const options = byId('chat-options');
 const input = byId('chat-input');
 let type = '';
 let selected = null;
 let visit = false;
 let property = null;
 let question = '';
 let email = '';
 let phone = '';
 let completed = false;
 let sending = false;
 let activationPending = false;


 function emailDraft(enquiry){
  const body = [enquiry, 'Mobile: ' + phone, email && 'Email: ' + email].filter(Boolean).join('\r\n');
  return 'mailto:'+contactEmail+'?subject='+encodeURIComponent('Nilam Estates property enquiry')+'&body='+encodeURIComponent(body);
 }
 function bubble(text, buyer=false){
  const node = document.createElement('p');
  node.className = buyer ? 'buyer-message' : 'bot-message';
  node.textContent = text;
  history.append(node);
 }
 function button(label, action){
  const node = document.createElement('button');
  node.type = 'button';
  node.textContent = label;
  node.onclick = () => { action(); draw(); options.querySelector('input,button,a')?.focus({preventScroll:true}); };
  options.append(node);
 }
 function link(label, url, external=false){
  const node = document.createElement('a');
  node.href = url;
  node.textContent = label;
  if(external){node.target='_blank'; node.rel='noopener noreferrer';}
  options.append(node);
 }
 function reset(){
  if(sending)return;

  type=''; selected=null; visit=false; property=null; question='';
  email=''; phone=''; completed=false; activationPending=false; input.value='';
 }
 function contactStep(){
  const enquiry=question || (visit?t('Site visit request','நேரில் பார்வையிட விரும்புகிறேன்'):t('Property enquiry','சொத்து விசாரணை')+' · '+t(...property.name)+' · '+place(property));
  if(!completed){
   if(activationPending){
    bubble(t('Email activation is pending. You can send this enquiry using the prepared email draft.','மின்னஞ்சல் சேவையைச் செயல்படுத்த வேண்டியுள்ளது. தயாராக உள்ள மின்னஞ்சல் வரைவைப் பயன்படுத்தி விசாரணையை அனுப்பலாம்.'));
    link(t('Open email draft','மின்னஞ்சல் வரைவைத் திறக்கவும்'),emailDraft(enquiry));
    button(t('Edit enquiry details','விசாரணை விவரங்களைத் திருத்தவும்'),()=>{activationPending=false;});
    return;
   }
   bubble(t('Enter your mobile number to send your enquiry to our team by email.','எங்கள் குழுவிற்கு மின்னஞ்சல் மூலம் விசாரணையை அனுப்ப உங்கள் கைபேசி எண்ணை உள்ளிடுங்கள்.'));
   const form=document.createElement('form');
   form.className='chat-contact-form';
   function field(labelText,kind,value,onChange){
    const label=document.createElement('label');
    label.textContent=labelText;
    const field=document.createElement('input');
    field.type=kind; field.required=kind==='tel'; field.autocomplete=kind; field.value=value;
    field.oninput=()=>{onChange(field.value);field.setCustomValidity('');};
    label.append(field);form.append(label);
    return field;
   }
   const address=field(t('Email (optional)','மின்னஞ்சல் (விருப்பம்)'),'email',email,value=>email=value);
   const mobile=field(t('Indian mobile number','இந்திய கைபேசி எண்'),'tel',phone,value=>phone=value);
   mobile.placeholder='+91 98765 43210';
   const submit=document.createElement('button');
   submit.type='submit';submit.disabled=sending;submit.textContent=t('Submit enquiry','விசாரணையை அனுப்பவும்');form.append(submit);
   form.onsubmit=async e=>{
    e.preventDefault();
    const digits=mobile.value.trim().replace(/[\s()-]/g,'');
    if(!/^(?:(?:\+?91)|0)?[6-9]\d{9}$/.test(digits)){
     mobile.setCustomValidity(t('Enter a valid 10-digit Indian mobile number.','சரியான 10 இலக்க இந்திய கைபேசி எண்ணை உள்ளிடுங்கள்.'));
    }
    if(sending || !form.reportValidity())return;
    email=address.value.trim();phone='+91'+digits.slice(-10);
    sending=true;submit.disabled=true;
    try {
     const fields=new URLSearchParams({
      _subject:'Nilam Estates property enquiry',
      _url:location.origin+location.pathname,
      Enquiry:enquiry,
      Mobile:phone
     });
     if(email)fields.set('email',email);
     const response=await fetch('https://formsubmit.co/ajax/'+encodeURIComponent(contactEmail),{
      method:'POST',headers:{Accept:'application/json'},body:fields,signal:AbortSignal.timeout(20000)
     });
     const result=await response.json();
     if(/activat/i.test(result.message || '')){
      activationPending=true;
      sending=false;
      draw();
      options.querySelector('a')?.focus({preventScroll:true});
      return;
     }
     if(!response.ok || ![true,'true'].includes(result.success))throw Error('Submission unconfirmed');
     completed=true;
    } catch {
     sending=false;draw();
     const notice=document.createElement('p');
     notice.setAttribute('role','status');
     notice.textContent=t('We could not confirm delivery. Open the email draft below and press Send in your email app.','விசாரணை சென்றடைந்ததை உறுதிப்படுத்த இயலவில்லை. கீழே உள்ள மின்னஞ்சல் வரைவைத் திறந்து அனுப்பவும்.');
     const draft=document.createElement('a');
     draft.href=emailDraft(enquiry);
     draft.textContent=t('Open email draft','மின்னஞ்சல் வரைவைத் திறக்கவும்');
     options.prepend(notice,draft);
     draft.focus();
     return;
    }
    sending=false;
    draw();options.querySelector('a')?.focus({preventScroll:true});
   };
   options.append(form);return;
  }
  if(property)link(t('View property details','சொத்து விவரங்களைப் பார்க்க'),'/property/'+property.slug);
  bubble(t('Your enquiry has been submitted.','உங்கள் விசாரணை சமர்ப்பிக்கப்பட்டது.'));
 }
 function draw(){
  const title = t('Property assistant','சொத்து உதவியாளர்');
  byId('chat-title').textContent = title;
  launcher.querySelector('b').textContent = t('Chat','அரட்டை');
  launcher.setAttribute('aria-label',title);
  byId('chat-close').setAttribute('aria-label',t('Close chat','அரட்டையை மூடு'));
  byId('chat-reset').setAttribute('aria-label',t('Start again','மீண்டும் தொடங்கு'));
  input.placeholder = t('Ask about a property…','சொத்து பற்றி கேட்க…');
  input.setAttribute('aria-label',input.placeholder);
  byId('chat-send').textContent = t('Continue','தொடரவும்');
  history.replaceChildren();
  options.replaceChildren();
  bubble(t('Welcome to Nilam Estates. How can I help you?','நிலம் எஸ்டேட்ஸுக்கு வரவேற்கிறோம். உங்களுக்கு என்ன உதவி வேண்டும்?'));
  const plots = t('Browse plots','மனைகளைப் பார்க்க');
  const villas = t('Browse villas','வில்லாக்களைப் பார்க்க');
  const siteVisit = t('Request a site visit','நேரில் பார்வையிட');
  byId('chat-question').style.display=(visit || question || property)?'none':'';
  if(visit || question){
   bubble(question || siteVisit,true);
   contactStep();
  }else if(type){
   bubble(type==='plot'?plots:villas,true);
   bubble(t('Which district interests you?','எந்த மாவட்டத்தில் தேடுகிறீர்கள்?'));
   if(selected===null){
    districts.forEach((_,i)=>button(district(i),()=>{selected=i;}));
   }else{
    bubble(district(selected),true);
    if(property){
     bubble(t(...property.name),true);
     contactStep();
    }else{
    const matches=listings.filter(p=>p.type===type && p.district===selected);
    bubble(matches.length?t('Choose a listing to see photos and details.','படங்களையும் விவரங்களையும் பார்க்க ஒரு சொத்தைத் தேர்வு செய்யுங்கள்.'):t('No matching listings yet.','தற்போது பொருந்தும் சொத்துகள் இல்லை.'));
    matches.forEach(p=>button(t(...p.name),()=>{property=p;}));
    button(t('Change district','மாவட்டத்தை மாற்று'),()=>{selected=null;});
    }
   }
  }else{
   button(plots,()=>{type='plot';});
   button(villas,()=>{type='house';});
   button(siteVisit,()=>{visit=true;});
  }
  if(type || visit || question)button(t('Main menu','முதன்மை பட்டியல்'),reset);
  const body=panel.querySelector('.chat-body');
  body.scrollTop=body.scrollHeight;
 }
 function close(){panel.hidden=true;launcher.setAttribute('aria-expanded','false');launcher.focus();}
 launcher.onclick=()=>{
  if(!panel.hidden){close();return;}
  panel.hidden=false;launcher.setAttribute('aria-expanded','true');draw();byId('chat-close').focus();
 };
 byId('visit-request').onclick=()=>{
  if(sending)return;
  reset();
  visit=true;
  panel.hidden=false;
  launcher.setAttribute('aria-expanded','true');
  draw();
  options.querySelector('input')?.focus();
 };
 byId('chat-close').onclick=close;
 byId('chat-reset').onclick=()=>{reset();draw();};
 panel.onkeydown=e=>{if(e.key==='Escape')close();};
 byId('chat-question').onsubmit=e=>{
  e.preventDefault();
  const message=input.value.trim();
  if(message){question=message;draw();options.querySelector('input')?.focus();}
 };
 document.addEventListener('site-language-change',draw);
 draw();launcher.hidden=false;
})();
