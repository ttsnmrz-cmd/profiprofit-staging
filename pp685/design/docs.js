/* #685 design preview only. Documents live in the current page. */
(() => {
  'use strict';
  const labels = {
    ru: {
      title:'Дипломы и сертификаты', upload:'Загрузить', diploma:'Диплом', sample:'ОБРАЗЕЦ',
      warning:'Перед публикацией убедитесь, что документы не содержат конфиденциальных данных, которые вы не хотите показывать публично.',
      details:'До 10 документов · PDF, JPEG, PNG, WebP · до 5 МБ каждый',
      full:'Можно добавить не более 10 документов.', invalid:'Не удалось добавить файл. Выберите PDF, JPEG, PNG или WebP до 5 МБ.',
      rename:'Переименовать', previous:'Переместить раньше', next:'Переместить позже', remove:'Удалить', open:'Увеличить', close:'Закрыть',
      certificate:'СЕРТИФИКАТ', pdf:'Открыть PDF', empty:'Документ'
    },
    en: {
      title:'Diplomas and certificates', upload:'Upload', diploma:'Diploma', sample:'SAMPLE',
      warning:'Before publishing, make sure your documents contain no confidential information you want to keep private.',
      details:'Up to 10 documents · PDF, JPEG, PNG, WebP · 5 MB each',
      full:'You can add up to 10 documents.', invalid:'Could not add this file. Choose a PDF, JPEG, PNG or WebP up to 5 MB.',
      rename:'Rename', previous:'Move earlier', next:'Move later', remove:'Remove', open:'Enlarge', close:'Close',
      certificate:'CERTIFICATE', pdf:'Open PDF', empty:'Document'
    },
    pl: {
      title:'Dyplomy i certyfikaty', upload:'Prześlij', diploma:'Dyplom', sample:'WZÓR',
      warning:'Przed publikacją upewnij się, że dokumenty nie zawierają poufnych danych, których nie chcesz upubliczniać.',
      details:'Do 10 dokumentów · PDF, JPEG, PNG, WebP · do 5 MB każdy',
      full:'Możesz dodać maksymalnie 10 dokumentów.', invalid:'Nie udało się dodać pliku. Wybierz PDF, JPEG, PNG lub WebP do 5 MB.',
      rename:'Zmień nazwę', previous:'Przenieś wcześniej', next:'Przenieś później', remove:'Usuń', open:'Powiększ', close:'Zamknij',
      certificate:'CERTYFIKAT', pdf:'Otwórz PDF', empty:'Dokument'
    }
  };
  const names = lang => ['TESOL', 'TEFL', (labels[lang] || labels.en).diploma];
  window.sampleDocs = lang => names(lang).map((name, sample) => ({name, sample}));
  const icons = {
    upload:'M12 16V4m-5 5 5-5 5 5M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4',
    previous:'M15 5l-7 7 7 7', next:'M9 5l7 7-7 7',
    rename:'M16 4l4 4L8 20l-5 1 1-5zM13 7l4 4', remove:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
    close:'M5 5l14 14M5 19 19 5'
  };
  function elem(tag, cls, text) {
    const node = document.createElement(tag);
    node.className = cls;
    if (text) node.textContent = text;
    return node;
  }
  function button(key, title, action) {
    const b = elem('button', 'dc-button dc-'+key);
    b.type = 'button';
    b.title = title;
    b.setAttribute('aria-label', title);
    if (icons[key]) b.innerHTML = '<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[key]+'"/></svg>';
    b.onclick = action;
    return b;
  }

  // Vector facsimiles with no personal or institutional data.
  function sample(index, t) {
    const title = ['TESOL','TEFL',t.diploma][index];
    const page = elem('span', 'dc-sample dc-'+index);
    const corner = '<path d="M25 92V25h76 M33 79V33h51 M25 63c21 0 38-17 38-38 M39 49l10-10 10 10-10 10Z"/>';
    const side = '<path d="M111 291h100m-87 12h74M108 283q15 18 27-16t-5 5q-5 10 14-1t10 6q14-14 17 0l17-5"/>';
    page.innerHTML = `<svg aria-hidden="true" viewBox="0 0 520 352" width="520" height="352">
      <g fill="none" stroke="currentColor">
        <rect x="14" y="14" width="492" height="324" stroke-width="2.6"/>
        <rect x="20" y="20" width="480" height="312" stroke-width="1"/>
        <g stroke-width="3">${corner}<g transform="translate(520 0) scale(-1 1)">${corner}</g>
          <g transform="translate(0 352) scale(1 -1)">${corner}</g><g transform="translate(520 352) scale(-1 -1)">${corner}</g></g>
        <path stroke-width="2" d="M135 56h57m136 0h57M116 149h121m46 0h121M245 149l15-5 15 5-15 5Z"/>
        <path stroke-width="4" opacity=".48" d="M173 163h174M146 221h228M181 234h158"/>
        <g opacity=".7" stroke-width="2">${side}<g transform="translate(520 0) scale(-1 1)">${side}</g></g>
      </g>
      <g fill="currentColor" text-anchor="middle" font-family="Georgia,serif">
        <text y="64" x="260" font-size="24" font-weight="bold" letter-spacing="2">${t.sample}</text>
        <text y="130" x="260" font-size="62" font-weight="bold" letter-spacing="4">${title}</text>
        <text y="205" x="260" font-family="Georgia,serif" font-size="38" font-style="italic">AK</text>
      </g>
      <g transform="translate(260 277)">
        <path fill="currentColor" d="M-19 6l-16 40 14-7 5 11 15-35M19 6l16 40-14-7-5 11-15-35"/>
        <circle r="28" fill="#c69a4c" stroke="#f8d987" stroke-width="3" stroke-dasharray="3 2"/>
        <circle r="22" fill="#eacc7d" stroke="#fcf1c5" stroke-width="2"/>
        <path fill="#95672c" d="M0-15l4 10 11 1-8 7 2 11-9-6-9 6 2-11-8-7 11-1Z"/>
      </g>
    </svg>`;
    return page;
  }
  function media(doc, t, large = false) {
    if (Number.isInteger(doc.sample)) return sample(doc.sample, t);
    if (doc.mime==='application/pdf') {
      if (!large) return elem('span','dc-pdf','PDF');
      const object=elem('object','dc-reader');
      object.type=doc.mime;
      object.data=doc.url;
      object.setAttribute('aria-label',doc.name);
      const link=elem('a','',t.pdf);
      link.target='_blank';
      link.rel='noopener noreferrer';
      link.href=doc.url;
      object.append(link);
      return object;
    }
    const img=elem('img','dc-image');
    img.src=doc.url;
    img.alt='';
    return img;
  }
  function enlarge(doc, t) {
    const dialog=elem('dialog','dc-view');
    dialog.setAttribute('aria-label',doc.name);
    const toolbar=elem('div','dc-toolbar');
    toolbar.append(elem('strong','',doc.name),button('close',t.close,()=>dialog.close()));
    dialog.append(toolbar,media(doc,t,true));
    document.body.append(dialog);
    dialog.onclose=()=>dialog.remove();
    dialog.onclick=e=>{
      if(e.target!==dialog)return;
      const r=dialog.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
    };
    dialog.showModal();
  }
  const types=['application/pdf','image/jpeg','image/png','image/webp'];
  async function localFile(file, t) {
    if (!types.includes(file.type) || !file.size || file.size>5*1024*1024) throw Error();
    if (file.type===types[0]) {
      if (await file.slice(0,5).text()!=='%PDF-') throw Error();
    } else {
      const bitmap=await createImageBitmap(file);
      bitmap.close();
    }
    return {name:file.name.replace(/\.[^.]*$/,'').trim().slice(0,100)||t.empty, mime:file.type, url:URL.createObjectURL(file)};
  }

  window.showDocs = (host,docs,{lang='ru',edit=false,onChange=()=>{}}={})=>{
    const t=labels[lang]||labels.en;
    const root=elem('div','dc-docs');
    const grid=elem('div','dc-grid');
    const status=elem('p','dc-note');
    const upload=button('upload',t.upload,()=>input.click());
    const input=elem('input','dc-chooser');
    input.type='file';
    input.multiple=true;
    input.accept=types.join(',');
    input.hidden=true;
    input.onchange=async()=>{
      const files=Array.from(input.files);
      input.value='';
      upload.disabled=true;
      status.textContent=({ru:'Загрузка…',en:'Loading…',pl:'Wczytywanie…'})[lang];
      let error='';
      let changed=false;
      for(const file of files){
        if(docs.length>=10){error=t.full;break;}
        try {docs.push(await localFile(file,t));changed=true;}
        catch {error=t.invalid;}
      }
      status.textContent=error;
      redraw();
      if(changed)onChange();
    };
    if(edit){
      const toolbar=elem('div','dc-toolbar');
      upload.append(document.createTextNode(t.upload));
      toolbar.append(elem('h3','dc-title',t.title),upload);
      status.setAttribute('role','status');
      root.append(toolbar,input,elem('p','dc-help',t.details),grid,status,elem('p','dc-warning',t.warning));
    }else root.append(grid);
    host.replaceChildren(root);
    function redraw(){
      upload.disabled=docs.length>=10;
      grid.replaceChildren();
      docs.forEach((doc,i)=>{
        const title=()=>doc.sample===2&&!doc.renamed?t.diploma:doc.name;
        const card=elem('div','dc-card');
        const open=button('open',t.open+' · '+title(),()=>enlarge({...doc,name:title()},t));
        const name=elem('span','dc-name',title());
        open.append(media(doc,t),name);
        card.append(open);
        if(edit){
          const actions=elem('div','dc-actions');
          const move=step=>{
            docs.splice(i,1);
            docs.splice(i+step,0,doc);
            redraw();
            const btn=grid.children[i+step].querySelector(step<0?'.dc-previous':'.dc-next');
            (btn.disabled?grid.children[i+step].querySelector('.dc-rename'):btn).focus();
            onChange();
          };
          const previous=button('previous',t.previous,()=>move(-1));
          const next=button('next',t.next,()=>move(1));
          previous.disabled=i===0;
          next.disabled=i===docs.length-1;
          const rename=button('rename',t.rename,()=>{
            if(card.querySelector('input'))return;
            const field=elem('input','dc-label');
            field.maxLength=100;
            field.value=title();
            field.setAttribute('aria-label',t.rename);
            name.hidden=true;
            card.insertBefore(field,actions);
            function finish(cancel){
              field.onblur=null;
              const value=field.value.trim();
              field.remove();
              name.hidden=false;
              if(!cancel&&value&&value!==title()){
                doc.renamed=true;
                doc.name=value;
                name.textContent=value;
                open.title=t.open+' · '+value;
                open.setAttribute('aria-label',open.title);
                onChange();
              }
            }
            field.onblur=()=>finish(false);
            field.onkeydown=e=>{
              if(e.key==='Escape'||e.key==='Enter'){
                e.stopPropagation();e.preventDefault();
                finish(e.key==='Escape');rename.focus();
              }
            };
            field.focus();field.select();
          });
          const remove=button('remove',t.remove,()=>{
            docs.splice(i,1);status.textContent='';redraw();
            (grid.children[Math.min(i,docs.length-1)]?.querySelector('.dc-remove')||upload).focus();
            onChange();
          });
          actions.append(previous,rename,next,remove);
          card.append(actions);
        }
        grid.append(card);
      });
    }
    redraw();
  };
})();
