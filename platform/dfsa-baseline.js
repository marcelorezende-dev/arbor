/* AI Engagement Baseline Survey: the registration form is now the AI Engagement Baseline Survey, same link (Marcelo, 8 Dec 2026). */
(function(){
  var URL='https://forms.cloud.microsoft/e/829H1ELBUp';
  var st=document.createElement('style');
  st.textContent='.dfsaBase{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin:10px 0 12px;padding:10px 14px;border-radius:12px;background:#eef3e6;border:1.5px solid #9bb07a;font:14px/1.45 Inter,system-ui,sans-serif;color:#2c3a20}'+
   '.dfsaBase a{display:inline-flex;align-items:center;gap:6px;padding:7px 14px;border-radius:999px;background:#556f3b;color:#fff!important;font-weight:700;text-decoration:none}'+
   '.dfsaBase a:hover,.dfsaBase a:focus-visible{background:#4a6233}.dfsaBase span{flex:1 1 220px}';
  document.head.appendChild(st);
  function box(){var d=document.createElement('div');d.className='dfsaBase';d.innerHTML='<span>Registering or giving feedback? Start with the <b>AI Engagement Baseline Survey</b>.</span><a href="'+URL+'" target="_blank" rel="noopener">Take the AI Engagement Baseline Survey ↗</a>';return d}
  var fbp=document.getElementById('fbp');
  if(fbp&&!fbp.querySelector('.dfsaBase')){var f=document.getElementById('fbForm');if(f&&f.parentNode)f.parentNode.insertBefore(box(),f);else fbp.appendChild(box())}
})();
