// Language: ?lang=tr|en, then the saved choice, then the browser language (Turkish → tr, anything else → en).
(function(){
  var q=new URLSearchParams(location.search).get('lang');
  var l=q||localStorage.getItem('tidy_lang')||((navigator.language||'en').toLowerCase().indexOf('tr')===0?'tr':'en');
  if(l!=='tr'&&l!=='en')l='en';
  document.documentElement.lang=l;
  window.toggleLang=function(){var n=document.documentElement.lang==='tr'?'en':'tr';document.documentElement.lang=n;localStorage.setItem('tidy_lang',n);};
})();
