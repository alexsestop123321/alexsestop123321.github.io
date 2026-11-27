/* Счётчик Яндекс Метрики для всех страниц сайта.
   Чтобы подключить счётчик, впишите его номер вместо 0 и сохраните файл. */
var METRIKA_ID = 0;
if (METRIKA_ID) {
  (function (m, e, t, r, i, k, a) {
    m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
    m[i].l = 1 * new Date();
    for (var j = 0; j < document.scripts.length; j++) { if (document.scripts[j].src === r) { return; } }
    k = e.createElement(t), a = e.getElementsByTagName(t)[0], k.async = 1, k.src = r, a.parentNode.insertBefore(k, a);
  })(window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
  ym(METRIKA_ID, "init", { clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: true });
}

/* Цели учебного проекта. Номер собственного счётчика задаётся выше. */
function kodGoal(name) {
  if (METRIKA_ID && typeof ym === 'function') ym(METRIKA_ID, 'reachGoal', name);
  if (location.hostname === 'localhost' || location.hostname === '127.0.0.1' || new URLSearchParams(location.search).has('goal_debug')) console.info('[КодСтарт goal]', name);
}
document.addEventListener('click', function(e){
  var a=e.target.closest('a[data-goal]'); if(a) kodGoal(a.dataset.goal);
});
var mf=document.getElementById('module-form');
if(mf) mf.addEventListener('submit',function(e){
  e.preventDefault(); if(!mf.checkValidity()) return;
  try { localStorage.setItem('kodstart_module_started','yes'); } catch(e) {}
  document.getElementById('module-result').hidden=false;
  if(!mf.dataset.completed){mf.dataset.completed='1';kodGoal('module_start');}
});
var quiz=document.getElementById('quiz');
if(quiz) quiz.addEventListener('submit',function(){
  if(Array.from(quiz.querySelectorAll('fieldset')).every(function(f){return f.querySelector('input:checked');})) kodGoal('quiz_complete');
});
