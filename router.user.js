// ==UserScript==
// @name         راوتر البيت | FiberHome HG6145D2
// @namespace    router-home.local
// @version      0.1.0
// @description  مساعد محلي لمراجعة وتجهيز حقول راوتر WE من صفحته الأصلية.
// @match        https://192.168.1.1/*
// @run-at       document-idle
// @noframes
// @grant        none
// @downloadURL  none
// ==/UserScript==

(() => {
  'use strict';
  if (window.top !== window.self || location.origin !== 'https://192.168.1.1' || !document.body || document.getElementById('router-home-panel')) return;
  const host = document.createElement('div'); host.id = 'router-home-panel'; host.lang = 'ar-EG'; host.dir = 'rtl';
  const shadow = host.attachShadow({mode:'closed'});
  const elem = (tag, text, cls) => { const n = document.createElement(tag); if (text !== undefined) n.textContent=text; if (cls) n.className=cls; return n; };
  const style = elem('style'); style.textContent = `
    :host{all:initial;position:fixed;bottom:16px;left:16px;z-index:2147483645;color:#edf6ff;direction:rtl;font:14px/1.55 Tahoma,Arial,sans-serif;color-scheme:dark}
    :host([data-mobile]){inset:auto;top:0;left:0;padding:max(8px,env(safe-area-inset-top)) max(9px,env(safe-area-inset-right)) max(8px,env(safe-area-inset-bottom)) max(9px,env(safe-area-inset-left));transform-origin:top left;pointer-events:none}
    :host([data-mobile]) .panel{width:max(190px,min(425px,calc(var(--phone-width) - max(9px,env(safe-area-inset-right)) - max(9px,env(safe-area-inset-left)))));max-height:min(755px,calc(var(--phone-height) - max(8px,env(safe-area-inset-top)) - max(8px,env(safe-area-inset-bottom))));pointer-events:auto}
    :host([data-mobile]) button{min-height:44px}:host([data-mobile]) input{font-size:16px;min-height:44px}:host([data-mobile]) .launch{pointer-events:auto}
    *{box-sizing:border-box}h2,h3,p{margin:0}h2{font-size:21px}h3{font-size:15px}p{margin:6px 0}.panel{width:min(425px,calc(100vw - 32px));max-height:min(89vh,755px);overflow:auto;background:#152331;border:1px solid #426077;border-radius:19px;box-shadow:0 14px 46px #0009}
    header{position:sticky;top:0;z-index:1;padding:15px 15px 11px;background:#20394a;display:flex;justify-content:space-between;align-items:start;gap:12px}.sub{color:#a9e9d9;font:700 12px Arial;letter-spacing:.5px}.body{padding:0 13px 13px}.block{background:#1d2f40;border:1px solid #324b60;border-radius:12px;margin-top:9px;padding:10px}.dim{color:#becfdd;font-size:12px}.notice{color:#d3e8f2;background:#213e48;padding:8px 10px;border-radius:8px;margin:9px 0;font-size:12px}.warning{color:#fff0cb;background:#4a3d2a;padding:8px 10px;border-radius:8px}.review{border-color:#a6d6cb}.row{display:flex;flex-wrap:wrap;gap:6px}.slots{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;margin:8px 0}.slot{border:1px solid #456079;border-radius:7px;text-align:center;padding:4px;font-size:11px}.slot.active{background:#295549;border-color:#77c6b2}.slot small{display:block;color:#c4d8df}
    button{font:inherit;color:#eaf4ff;background:#2b445a;border:1px solid #52708a;border-radius:8px;padding:6px 9px;cursor:pointer;min-height:34px}button:hover{background:#34576d}button.primary{background:#a4ebd3;color:#12362d;border-color:#a4ebd3;font-weight:bold}button:focus-visible,input:focus-visible{outline:2px solid #a8e9d8;outline-offset:2px}input{font:inherit;width:100%;color:#eff7ff;background:#121f2a;border:1px solid #52708a;border-radius:7px;padding:7px;margin:4px 0 7px}label{display:block}.meta{color:#b8cddc;overflow-wrap:anywhere;display:block;font-size:11px}.launch{padding:7px 12px;background:#20394a;box-shadow:0 5px 19px #0008}.scroll{min-width:0}.device{background:#152431;border:1px solid #405b72;border-radius:9px;padding:8px;margin-top:6px}.device h4{font-size:14px;margin:0 0 3px;overflow-wrap:anywhere}.datum{display:grid;grid-template-columns:29px minmax(0,1fr) auto;align-items:center;gap:6px;margin:3px 0}.datum bdi{direction:ltr;text-align:right;overflow-wrap:anywhere;user-select:all;-webkit-user-select:all}.datum button{font-size:12px}.copy-status{font-size:12px;color:#a9e9d9;min-height:18px}bdi{unicode-bidi:isolate}
  `;
  shadow.append(style); document.body.append(host);
  const launch=elem('button','راوتر البيت','launch'); launch.type='button'; shadow.append(launch);
  const panel=elem('section',undefined,'panel'); panel.setAttribute('aria-label','مساعد راوتر البيت'); shadow.append(panel);
  const header=elem('header'); const titles=elem('div'); titles.append(elem('p','FiberHome HG6145D2','sub'),elem('h2','راوتر البيت')); header.append(titles); panel.append(header);
  const close=elem('button','تصغير'); close.type='button'; header.append(close);
  const body=elem('div',undefined,'body'); panel.append(body);
  const vis = (e) => {
    if (!e || !e.isConnected || !e.getClientRects().length || e.closest('[hidden],[aria-hidden="true"]')) return false;
    const w=e.ownerDocument.defaultView;
    return w && w.getComputedStyle(e).visibility==='visible';
  };
  const norm = s => String(s??'').replace(/\s+/g,' ').trim();
  const clean = (s,max=96) => norm(s).replace(/[\u202a-\u202e\u2066-\u2069\u0000-\u001f]/g,'').slice(0,max);
  const list = (d,q) => [...d.querySelectorAll(q)].filter(vis);
  const uniq = (xs) => xs.length===1 ? xs[0] : null;
  const bdi = (value) => elem('bdi',clean(value));
  const panelButton = (parent,label,fn,cls) => { const b=elem('button',label,cls); b.type='button'; b.addEventListener('click',fn); parent.append(b); return b; };
  const meta = (n) => n ? `${n.tagName.toLowerCase()}${n.type ? ':'+n.type : ''} · ${clean(n.name || n.id || 'بلا معرّف',50)}` : 'غير مؤكد';
  function documents(){
    const found=[document];
    for(let i=0;i<found.length&&i<12;i++) for(const fr of list(found[i],'iframe,frame')) try{
      const doc=fr.contentDocument;
      if(doc?.body && new URL(doc.URL).origin===location.origin && !found.includes(doc) && found.length<12) found.push(doc);
    }catch{ /* other frame is not used */ }
    return found;
  }
  const labelOf = (e) => {
    const row=e.closest('tr');
    const firstCell=row?.cells?.[0];
    const rowHeader=firstCell&&!firstCell.contains(e)?firstCell.textContent:'';
    return norm([...e.labels||[]].map(x=>x.textContent).concat(e.getAttribute('aria-label')||'',rowHeader).join(' '));
  };
  const ident = (e) => norm(`${e.name || ''} ${e.id || ''}`).replace(/([a-z])([A-Z])/g,'$1 $2').replace(/[_-]/g,' ');
  const forms = (doc) => list(doc,'form').filter(f=>{
    try { return new URL(f.action,doc.URL).origin===location.origin && (!f.target || f.target==='_self'); } catch { return false; }
  });
  const apply = (f) => uniq(list(f,'button,input[type=submit],input[type=button]').filter(e=>e.form===f&&!e.disabled&&!e.hasAttribute('formaction')&&/^(apply|save)$/i.test(norm(e.value || e.textContent))));
  const inForm = (f, query) => list(f,query).filter(e=>e.form===f&&!e.disabled&&!e.readOnly);
  const breadcrumb = (doc,regex) => regex.test((doc.body?.innerText||'').slice(0,45000));
  function wifi(doc){
    const paths=['2.4G','5G'].filter(g=>breadcrumb(doc,new RegExp('Network\\s*(?:»|›|>)\\s*WLAN Settings\\s*(?:»|›|>)\\s*'+g.replace('.','\\.')+'\\s+Advanced\\b','i')));
    if(paths.length!==1)return null;
    const candidates=forms(doc).map(f=>{
      const choice=uniq(inForm(f,'select').filter(e=>/\bssid\s*choice\b/i.test(labelOf(e))&&/ssid/i.test(ident(e))&&[...e.options].some(o=>/^(?:ssid\s*)?[1-4]$/i.test(norm(o.textContent)))));
      const name=uniq(inForm(f,'input[type=text],input:not([type])').filter(e=>/\bssid\s*name\b/i.test(labelOf(e))&&/ssid/i.test(ident(e))));
      const pw=uniq(inForm(f,'input[type=password]').filter(e=>/\b(?:wpa\s*(?:pre.shared\s*)?key|(?:pre.shared|security|wpa)\s*key|passphrase|wi.fi\s*password)\b/i.test(labelOf(e))&&/wpa|psk|passphrase|wifi|wlan|pre.?shared/i.test(ident(e))));
      const radios=inForm(f,'input[type=radio]').filter(e=>/ssid/i.test(ident(e))&&/\benable\b|\bdisable\b/i.test(labelOf(e)));
      const ownLabel=e=>norm([...e.labels||[]].map(l=>l.textContent).join(' ')||e.getAttribute('aria-label')||'');
      const on=uniq(radios.filter(e=>/^enable$/i.test(ownLabel(e))));
      const off=uniq(radios.filter(e=>/^disable$/i.test(ownLabel(e))));
      const toggle=on&&off&&on.name&&on.name===off.name&&on.checked!==off.checked ? {on,off} : null;
      const slot=Number(norm(choice?.selectedOptions[0]?.textContent).match(/^(?:ssid\s*)?([1-4])$/i)?.[1]);
      return {f,choice,name,pw,toggle,slot,band:paths[0],save:apply(f)};
    }).filter(v=>v.choice&&v.name&&v.slot);
    return uniq(candidates);
  }
  const macKey = (s) => s.replace(/[:-]/g,'').toUpperCase();
  const macExact = (s) => /^([0-9A-F]{2})([:-])([0-9A-F]{2}\2){4}[0-9A-F]{2}$/i.test(norm(s));
  function macFilter(doc, mac){
    if(!breadcrumb(doc,/Security\s*(?:»|›|>)\s*Firewall\s*(?:»|›|>)\s*MAC Filtering\b/i))return null;
    return uniq(forms(doc).map(f=>{
      // Never change the filter's mode. A selected, positively labelled deny mode is required.
      const controls=inForm(f,'select,input[type=radio]:checked');
      const modes=controls.filter(e=>/\b(?:mac\s*)?(?:filter\s*)?mode\b/i.test(labelOf(e))&&/mode|policy/i.test(ident(e)));
      const mode=uniq(modes);
      const modeLabel=mode?.tagName==='SELECT' ? norm(mode.selectedOptions[0]?.textContent) : norm([...mode?.labels||[]].map(l=>l.textContent).join(' '));
      if(!/^(?:deny(?:list)?|blacklist|block)$/i.test(modeLabel))return null;
      const rows=list(f,'tr').filter(tr=>[...tr.cells].some(td=>macExact(td.textContent)&&macKey(norm(td.textContent))===mac));
      const tr=uniq(rows);
      if(!tr)return null;
      const control=uniq(inForm(f,'input[type=checkbox]').filter(e=>tr.contains(e)&&/^(?:block|deny|blacklist)(?:\s+device)?$/i.test(norm([...e.labels||[]].map(l=>l.textContent).join(' ')||e.getAttribute('aria-label')))&&/block|deny|blacklist/i.test(ident(e))));
      return control ? {f,control,save:apply(f)} : null;
    }).filter(Boolean));
  }
  function devices(doc){
    if(!breadcrumb(doc,/Status\s*(?:»|›|>)\s*Wireless Status\s*(?:»|›|>)\s*Wi.Fi Client List\b/i)) return [];
    const found=[];
    for (const table of list(doc,'table')){
      const rows=[...table.rows].filter(vis);
      const index=rows.findIndex(row=>[...row.cells].some(c=>/^(?:mac|mac address)$/i.test(norm(c.textContent))));
      if(index<0)continue;
      const headers=[...rows[index].cells].map(c=>norm(c.textContent));
      const columns={mac:headers.findIndex(v=>/^(?:mac|mac address)$/i.test(v)),name:headers.findIndex(v=>/^(?:host\s*name|device name|client name)$/i.test(v)),ip:headers.findIndex(v=>/^(?:ip|ip address|add ip|added ip)$/i.test(v))};
      for (const row of rows.slice(index+1)){
        const mac=norm(row.cells[columns.mac]?.textContent); if(!macExact(mac))continue;
        found.push({mac,name:clean(row.cells[columns.name]?.textContent,45),ip:clean(row.cells[columns.ip]?.textContent,45)});
      }
    }
    return found;
  }
  let notice='';
  function draw(){
    body.replaceChildren();
    body.append(elem('p','افتح القسم المطلوب في الراوتر واضغط «اقرأ الصفحة دي». المساعد بيجهّز الحقول بس، والحفظ من الراوتر نفسه.','notice'));
    const actions=elem('div',undefined,'row'); body.append(actions); panelButton(actions,'اقرأ الصفحة دي',()=>{notice='';draw();});
    if(notice){const p=elem('p',notice,'warning');p.setAttribute('role','status');body.append(p);}
    const docs=documents();
    const net=uniq(docs.map(wifi).filter(Boolean));
    const netBox=elem('section',undefined,'block'); body.append(netBox); netBox.append(elem('h3','الواي فاي'));
    if(!net){netBox.append(elem('p','افتح Network › WLAN Settings › 2.4G Advanced أو 5G Advanced. لو الحقول مش واضحة، مفيش أي تعديل ممكن يتجهز.','dim'));}
    else{
      netBox.append(elem('p',`الباند: ${net.band} · افتح كل SSID في الراوتر عشان تقرأ حالته. دي الشاشة المفتوحة بس، مش قراءة لكل الشبكات.`,'dim'));
      const slots=elem('div',undefined,'slots'); netBox.append(slots);
      for(let i=1;i<=4;i++){const slot=elem('div',undefined,'slot'+(i===net.slot?' active':''));slot.append(bdi('SSID '+i),elem('small',i===net.slot?'مفتوح':'مش مقروء'));slots.append(slot);}
      const info=elem('p','الاسم الحالي: ');info.append(bdi(net.name.value||'غير ظاهر'));netBox.append(info);
      const pwInfo=net.pw?(net.pw.value.length?'حقل الباسورد فيه قيمة مخفية هنا، مش بنعرضها.':'حقل الباسورد ظاهر وفاضي، حالة الحماية مش مؤكدة من ده لوحده.'):'حقل الباسورد مش مؤكد في الصفحة دي.';
      netBox.append(elem('p',pwInfo,'dim'),elem('p',net.toggle?(net.toggle.on.checked?'الشبكة مفعّلة.':'الشبكة متوقفة.'):'حالة التشغيل مش مؤكدة.','dim'));
      const buttons=elem('div',undefined,'row');netBox.append(buttons);
      if(!net.save)netBox.append(elem('p','ما لقيناش زر حفظ واضح جوه نفس النموذج. التعديل مش متاح هنا.','warning'));
      else {
        panelButton(buttons,'تغيير الاسم',()=>reviewWifi(net,'name'));
        if(net.pw)panelButton(buttons,'باسورد جديد',()=>reviewWifi(net,'pw'));
        if(net.toggle?.off.checked)panelButton(buttons,'تجهيز تشغيل الشبكة',()=>reviewWifi(net,'on'));
      }
    }
    const deviceBox=elem('section',undefined,'block');body.append(deviceBox);deviceBox.append(elem('h3','الأجهزة المتصلة'));
    const seen=new Map();for(const record of docs.flatMap(devices)){const key=macKey(record.mac);if(!seen.has(key))seen.set(key,record);}
    if(seen.size){
      deviceBox.append(elem('p',`${seen.size} جهاز ظاهر في قائمة الراوتر`,'dim'));
      const scroll=elem('div',undefined,'scroll');deviceBox.append(scroll);
      const copyStatus=elem('p','', 'copy-status');copyStatus.setAttribute('role','status');
      for(const d of [...seen.values()].slice(0,120)){
        const card=elem('article',undefined,'device');card.append(elem('h4',d.name||'غير مسمّى'));scroll.append(card);
        for(const [label,value] of [['IP',d.ip],['MAC',d.mac]]){
          const line=elem('div',undefined,'datum');line.append(elem('span',label),bdi(value||'—'));card.append(line);
          if(value){const button=panelButton(line,'نسخ',async()=>{try{await navigator.clipboard.writeText(value);copyStatus.textContent=`اتنسخ ${label}.`;}catch{copyStatus.textContent='اضغط ضغطة مطوّلة على الرقم عشان تنسخه.';}});button.setAttribute('aria-label',`نسخ ${label}`);}
        }
      }
      deviceBox.append(copyStatus);
      if(seen.size>120)deviceBox.append(elem('p','القائمة بتعرض أول ١٢٠ جهاز.','dim'));
    } else deviceBox.append(elem('p','افتح Status › Wireless Status › Wi-Fi Client List. لو الجدول فاضي أو مش واضح، مفيش عدد بنعرضه.','dim'));
    const macBox=elem('section',undefined,'block');body.append(macBox);macBox.append(elem('h3','حظر جهاز بعنوان MAC'),elem('p','افتح Security › Firewall › MAC Filtering. المساعد ما بيغيّرش وضع الحظر وما بيضيفش قواعد جديدة. لازم يكون فيه صف للجهاز وزر حظر واضح.','dim'));
    const hasFilter=docs.some(d=>breadcrumb(d,/Security\s*(?:»|›|>)\s*Firewall\s*(?:»|›|>)\s*MAC Filtering\b/i));
    if(hasFilter){
      const label=elem('label','عنوان الجهاز');const input=elem('input');input.type='text';input.dir='ltr';input.maxLength=17;input.autocomplete='off';input.placeholder='AA:BB:CC:DD:EE:FF';label.append(input);macBox.append(label);
      panelButton(macBox,'راجع الحظر',()=>{
        if(!macExact(input.value))return tell('اكتب عنوان MAC كامل وصحيح.');
        const raw=norm(input.value), key=macKey(raw);
        const before=uniq(documents().map(d=>macFilter(d,key)).filter(Boolean));
        if(!before?.save || before.control.checked)return tell('ما لقيناش صف واحد وزر حظر واضحين في وضع منع مؤكد، أو الصف متحدد بالفعل. ما عملناش أي تغيير.');
        const desc=elem('div');const line=elem('p','هنعلّم خانة الحظر للجهاز ');line.append(bdi(raw));desc.append(line,elem('span',meta(before.control),'meta'));
        review('راجع تجهيز الحظر',desc,()=>{
          const now=uniq(documents().map(d=>macFilter(d,key)).filter(Boolean));
          if(!now||now.control!==before.control||now.save!==before.save||now.control.checked)return false;
          now.control.checked=true;return now.control.checked;
        });
      });
    }
    const hasDeviceList=docs.some(d=>breadcrumb(d,/Status\s*(?:»|›|>)\s*Wireless Status\s*(?:»|›|>)\s*Wi.Fi Client List\b/i));
    if(net&&!hasFilter&&!hasDeviceList){deviceBox.remove();macBox.remove();}
    else if(hasFilter&&!hasDeviceList&&!net){deviceBox.remove();netBox.remove();}
    else if(hasDeviceList&&!hasFilter&&!net){netBox.remove();macBox.remove();}
    function tell(message){notice=message;draw();}
  }
  function reviewWifi(before,key){
    const target=key==='on'?before.toggle.on:before[key];
    const desc=elem('div');const id=elem('p','هنجهّز الحقل ده في: ');id.append(bdi(`${before.band} · SSID ${before.slot}`));desc.append(id,elem('span',meta(target),'meta'));
    let input;
    if(key==='on')desc.append(elem('p','هيتحدد تشغيل الشبكة. اسم واي فاي إضافي مش معناه إن الضيوف معزولين عن أجهزة البيت.','warning'));
    else {
      if(key==='name'){const current=elem('p','الاسم الحالي: ');current.append(bdi(before.name.value));desc.append(current);}
      const label=elem('label',key==='pw'?'الباسورد الجديد (مخفي)':'الاسم الجديد');input=elem('input');input.type=key==='pw'?'password':'text'; input.autocomplete=key==='pw'?'new-password':'off'; input.dir='auto'; input.maxLength=key==='pw'?63:32;label.append(input);desc.append(label);
    }
    review(key==='pw'?'راجع تجهيز الباسورد':key==='name'?'راجع تجهيز الاسم':'راجع تجهيز التشغيل',desc,()=>{
      const current=uniq(documents().map(wifi).filter(Boolean));
      const again=key==='on'?current?.toggle?.on:current?.[key];
      if(!current?.save || again!==target || current.save!==before.save || current.choice!==before.choice || current.band!==before.band || current.slot!==before.slot || (key==='on'&&!current.toggle.off.checked))return false;
      if(key==='on'){again.checked=true;return again.checked;}
      const proposed=input.value;
      const size=new TextEncoder().encode(proposed).length;
      if(key==='pw' && (!/^[\x20-\x7e]{8,63}$/.test(proposed)||!proposed.trim()))return 'اكتب باسورد من ٨ لـ٦٣ حرف أو رقم أو رمز بالإنجليزي. ما تستخدمش مسافات لوحدها.';
      if(key==='name' && (!proposed.trim()||size>32||/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/.test(proposed)))return 'اكتب اسم ظاهر لا يزيد عن ٣٢ بايت. لو الاسم بالعربي جرّب اسم أقصر.';
      if(target.maxLength>0 && proposed.length>target.maxLength)return 'الاسم أو الباسورد أطول من اللي الحقل بيسمح بيه.';
      again.value=proposed; const applied=again.value===proposed;
      if(applied)input.value='';
      return applied;
    });
  }
  function review(title,detail,stage){
    body.replaceChildren();const card=elem('section',undefined,'block review');body.append(card);card.append(elem('h3',title),detail,elem('p','التأكيد هنا بيجهّز الحقل في الصفحة الأصلية بس. راجعه واضغط Apply / Save بنفسك في الراوتر عشان يتطبق.','notice'));
    const feedback=elem('p');feedback.setAttribute('role','status');card.append(feedback);
    const row=elem('div',undefined,'row');card.append(row);
    panelButton(row,'أكد تجهيز الحقل',()=>{
      const result=stage();
      if(typeof result==='string'){feedback.textContent=result;return;}
      notice=result?'اتجهّز الحقل بس، ولسه ما اتبعتش. صغّر اللوحة، راجع القيمة في صفحة الراوتر واضغط Apply / Save بنفسك. لو الصفحة ما قبلتش التغيير، اكتب القيمة من الراوتر نفسه.':'النموذج أو الحقل اتغيّر، أو مش متأكدين منه. مش هنكمل.';
      draw();
    },'primary');
    panelButton(row,'إلغاء',()=>{notice='';draw();});
  }
  const vv=window.visualViewport, mobile=Boolean(vv&&matchMedia('(pointer: coarse)').matches);
  if(mobile){
    host.dataset.mobile='true';
    const position=()=>{
      const scale=Math.max(0.25,vv.scale||1);
      host.style.setProperty('--phone-width',`${vv.width*scale}px`);
      host.style.setProperty('--phone-height',`${vv.height*scale}px`);
      const top=Math.max(vv.offsetTop,vv.offsetTop+vv.height-host.offsetHeight/scale);
      host.style.transform=`translate(${vv.offsetLeft}px,${top}px) scale(${1/scale})`;
    };
    vv.addEventListener('resize',position);vv.addEventListener('scroll',position);
    if(typeof ResizeObserver==='function')new ResizeObserver(position).observe(host);
    requestAnimationFrame(position);
  }
  close.addEventListener('click',()=>{body.replaceChildren();panel.hidden=true;launch.hidden=false;launch.focus();});
  launch.addEventListener('click',()=>{launch.hidden=true;panel.hidden=false;draw();});
  launch.hidden=true; draw();
})();
