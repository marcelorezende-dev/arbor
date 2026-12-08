/* Arbor's growth, featured in the M&E (SMEL) view with a live copy of Arbor's avatar (Marcelo, 8 Dec 2026).
   The full growth monitor still opens in its own window. Arbor was created and developed by Marcelo Rezende, FAO Forestry. */
(function(){
  var mep=document.getElementById('mep');if(!mep||document.getElementById('smelGrowth'))return;
  var st=document.createElement('style');
  st.textContent='#smelGrowth{margin:12px 0 14px;display:grid;grid-template-columns:minmax(0,230px) minmax(0,1fr);gap:14px;align-items:center;background:linear-gradient(160deg,#eef3e6,#fcf3d2);border:1.5px solid #d9e2c4;border-radius:16px;padding:12px 14px}'+
   '#smelGrowth .av{position:relative;aspect-ratio:4/5;border-radius:12px;overflow:hidden;background:#dfe9d3;box-shadow:inset 0 0 0 1px rgba(0,0,0,.06)}'+
   '#smelGrowth .av svg{position:absolute;inset:0;width:100%;height:100%}'+
   '#smelGrowth .gk{margin:0;font:700 11px Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#b5532e}'+
   '#smelGrowth h3{margin:2px 0 6px!important}'+
   '#smelGrowth p{margin:0 0 6px;font-size:14px}'+
   '#smelGrowth .chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 8px}'+
   '#smelGrowth .chips span{font:600 12px Inter,sans-serif;background:#fff;border:1px solid #d9e2c4;border-radius:999px;padding:3px 10px;color:#2c3a20}'+
   '#smelGrowth button{font:700 13px Inter,system-ui,sans-serif;min-height:0;padding:7px 14px;border-radius:999px;border:1.5px solid #556f3b;background:#556f3b;color:#fff;cursor:pointer}'+
   '#smelGrowth small{display:block;margin-top:6px;color:#6b6450;font-size:11.5px}'+
   '@media(max-width:560px){#smelGrowth{grid-template-columns:1fr}#smelGrowth .av{max-width:240px;margin:0 auto;width:100%}}';
  document.head.appendChild(st);
  var day=Math.max(1,Math.floor((Date.now()-new Date(2026,11,7).getTime())/86400000)+1);
  var box=document.createElement('div');box.id='smelGrowth';box.setAttribute('aria-label',"Arbor's growth");
  box.innerHTML='<div class="av" id="smelAv" role="img" aria-label="Arbor’s avatar, live"></div>'+
   '<div><p class="gk">SMEL · Learning about Arbor itself</p><h3>Arbor’s growth</h3>'+
   '<p>Systemic monitoring, evaluation and learning also applies to Arbor. Arbor grows only from outputs that an officer has rated: needs development, accurate or excellent. Each skill gains experience as it is used well.</p>'+
   '<div class="chips"><span>Day '+day+' of monitoring</span><span>Started 7 December 2026</span><span>Rated by an FAO officer, not by Arbor</span></div>'+
   '<small>Public summary. Skill ratings are kept by the officer.</small></div>';
  var anchor=mep.querySelector('.kflow');
  if(anchor&&anchor.parentNode===mep)anchor.insertAdjacentElement('afterend',box);else{var h=mep.querySelector('.cdlead');(h||mep.firstElementChild).insertAdjacentElement('afterend',box)}
  // Live avatar: a copy of the scene, framed on Arbor. It follows the same day and night, festive and fire gear looks.
  function avatar(){
    var src=document.querySelector('.stage>svg'),host=document.getElementById('smelAv');if(!src||!host||host.firstChild)return;
    var c=src.cloneNode(true);c.removeAttribute('aria-hidden');c.setAttribute('viewBox','200 110 400 470');c.setAttribute('preserveAspectRatio','xMidYMid slice');
    var sc=c.querySelector('#scene');if(sc)sc.setAttribute('style','transform:none!important');
    c.querySelectorAll('[role="button"],[tabindex]').forEach(function(e){e.removeAttribute('role');e.removeAttribute('tabindex')});
    c.style.pointerEvents='none';host.appendChild(c);
  }
  avatar();
  document.querySelectorAll('.nav button[data-view="me"]').forEach(function(b){b.addEventListener('click',function(){setTimeout(avatar,50)})});
  var gb=document.getElementById('growthBtn');if(gb)gb.addEventListener('click',function(){var n=document.querySelector('.nav button[data-view="me"]');if(n)n.click();setTimeout(function(){var g=document.getElementById('smelGrowth');if(g)g.scrollIntoView({behavior:'smooth',block:'center'})},300)});
})();
