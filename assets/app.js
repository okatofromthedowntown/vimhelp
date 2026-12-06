(function(){
  const q=document.getElementById('q'), cnt=document.getElementById('cnt'), empty=document.getElementById('empty');
  const sections=[...document.querySelectorAll('main section')];
  const entries=[...document.querySelectorAll('main .e')];
  const toc=[...document.querySelectorAll('nav.toc a')];
  let level=0;
  entries.forEach(e=>{ e._hay=(e.textContent+' '+(e.dataset.k||'')).toLowerCase().replace(/\s+/g,' '); });
  function norm(s){ return s.toLowerCase().replace(/ctrl\s*[-+]?\s*/g,'ctrl-').replace(/\s+/g,' ').trim(); }
  entries.forEach(e=>{ e._hay=norm(e._hay); });
  function apply(){
    const terms=norm(q.value).split(' ').filter(Boolean);
    let shown=0;
    sections.forEach(sec=>{
      const lv=+(sec.dataset.f||0);
      const levelOk=!level||lv===level;
      let any=false;
      sec.querySelectorAll('.e').forEach(e=>{
        const ok=levelOk&&terms.every(t=>e._hay.includes(t));
        e.classList.toggle('hidden',!ok);
        if(ok){any=true;shown++;}
      });
      const noEntries=!sec.querySelector('.e');
      const vis=noEntries?(levelOk&&!terms.length):any;
      sec.classList.toggle('hidden',!vis);
      const a=toc.find(x=>x.getAttribute('href')==='#'+sec.id);
      if(a) a.classList.toggle('dim',!vis);
    });
    // hide tables whose rows are all hidden
    document.querySelectorAll('main .tbl').forEach(t=>{
      const rows=t.querySelectorAll('.e');
      if(rows.length) t.classList.toggle('hidden',![...rows].some(r=>!r.classList.contains('hidden')));
    });
    cnt.textContent=(terms.length||level)?shown+' 条匹配':entries.length+' 条';
    empty.style.display=shown?'none':'block';
  }
  q.addEventListener('input',apply);
  document.querySelectorAll('.fbtn').forEach(b=>b.addEventListener('click',()=>{
    document.querySelectorAll('.fbtn').forEach(x=>x.classList.remove('on'));
    b.classList.add('on'); level=+b.dataset.f; apply();
  }));
  document.addEventListener('keydown',ev=>{
    if(ev.key==='/'&&document.activeElement!==q){ev.preventDefault();q.focus();q.select();}
    else if(ev.key==='Escape'&&document.activeElement===q){q.value='';apply();q.blur();}
  });
  apply();
})();
