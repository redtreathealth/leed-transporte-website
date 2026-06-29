/* Leed-Transporte — gemeinsame Front-End-Helfer (Reveal + Öffnungszeiten) */
(function(){
  // Foto-/Screenshot-Modus: alles sofort einblenden
  var PHOTO = location.search.indexOf('shot') !== -1;
  if(PHOTO){
    document.querySelectorAll('.reveal').forEach(function(el){ el.classList.add('in'); });
  } else {
    // Reveal beim Scrollen
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e,i){
        if(e.isIntersecting){ setTimeout(function(){ e.target.classList.add('in'); }, (i%4)*70); io.unobserve(e.target); }
      });
    },{threshold:.14});
    document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });
    // Sicherheitsnetz: nach kurzer Zeit alles zeigen (falls IO nicht greift)
    window.addEventListener('load', function(){ setTimeout(function(){ document.querySelectorAll('.reveal:not(.in)').forEach(function(el){ el.classList.add('in'); }); }, 1400); });
  }

  // Live-Öffnungszeiten / Status
  var SCHED = {1:[450,1200],2:[450,1200],3:[450,1200],4:[450,1200],5:[450,1200],6:[450,1020],0:null};
  var DAYS = ['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'];
  function fmt(m){ var h=Math.floor(m/60), mm=m%60; return (h<10?'0'+h:h)+':'+(mm<10?'0'+mm:mm); }
  var now=new Date(), day=now.getDay(), mins=now.getHours()*60+now.getMinutes();
  var t=SCHED[day], open=false, closeAt=null, label='', nextOpen=null;
  if(t && mins>=t[0] && mins<t[1]){ open=true; closeAt=t[1]; }
  if(!open){
    if(t && mins<t[0]){ nextOpen=t[0]; label='heute'; }
    else { for(var i=1;i<=7;i++){ var d=(day+i)%7; if(SCHED[d]){ nextOpen=SCHED[d][0]; label=(i===1?'morgen':DAYS[d]); break; } } }
  }
  var dot=document.getElementById('tbDot'), txt=document.getElementById('tbStatusTxt');
  if(dot&&txt){ if(open){ dot.className='tb-dot open'; txt.textContent='Jetzt geöffnet'; } else { dot.className='tb-dot closed'; txt.textContent='Geschlossen'; } }
  var hb=document.getElementById('heroStatusTxt');
  if(hb){ hb.textContent = open ? ('Jetzt geöffnet · bis '+fmt(closeAt)+' Uhr') : ('Geschlossen · öffnet '+label+' '+fmt(nextOpen)+' Uhr'); }
  var row=document.querySelector('.foot-hours .row[data-day="'+day+'"]');
  if(row) row.classList.add('today');

  // ===== Mobile-Menü (Dropdown-Panel unter dem Header) =====
  (function(){
    var header = document.querySelector('header.site');
    var toggle = header && header.querySelector('.menu-toggle');
    if(!header || !toggle) return;
    var navLinks = header.querySelector('.nav-links');
    var navRight = header.querySelector('.nav-right');
    if(!navLinks) return;

    // Panel aufbauen
    var panel = document.createElement('div');
    panel.className = 'mnav';
    var inner = document.createElement('div');
    inner.className = 'mnav-inner';

    // 1) Hauptnavigation (Leistungen, Über uns, Kontakt)
    navLinks.querySelectorAll('a').forEach(function(a){
      var l = document.createElement('a');
      l.href = a.getAttribute('href');
      l.textContent = a.textContent.trim();
      inner.appendChild(l);
    });

    // 2) Buttons rechts (Kundenportal + Offerte anfragen) als Links
    if(navRight){
      navRight.querySelectorAll('a').forEach(function(a){
        var l = document.createElement('a');
        l.href = a.getAttribute('href');
        l.textContent = a.textContent.trim();
        if(a.classList.contains('btn-dark')) l.className = 'mnav-cta';
        inner.appendChild(l);
      });
    }

    // 3) Telefon
    var tel = document.createElement('a');
    tel.href = 'tel:+41796183060';
    tel.className = 'mnav-tel';
    tel.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>079 618 30 60';
    inner.appendChild(tel);

    panel.appendChild(inner);
    header.appendChild(panel);

    function close(){ panel.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); }
    function open(){ panel.classList.add('open'); toggle.setAttribute('aria-expanded','true'); }

    toggle.setAttribute('aria-expanded','false');
    toggle.addEventListener('click', function(e){
      e.preventDefault();
      if(panel.classList.contains('open')) close(); else open();
    });
    // Schliessen bei Link-Klick
    inner.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', close); });
    // Schliessen bei Resize ins Desktop-Layout
    window.addEventListener('resize', function(){ if(window.innerWidth > 980) close(); });
  })();
})();
