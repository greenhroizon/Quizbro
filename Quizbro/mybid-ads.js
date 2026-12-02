/* MyBid banner and web-push loader. */
(function(){
  function loadMyBid(){
    const script=document.createElement('script');
    script.async=true;
    script.src='https://js.mbidpsh.com/static/scripts.js';
    document.body.appendChild(script);
  }
  window.refreshMyBidAds=loadMyBid;
  loadMyBid();
  if('serviceWorker' in navigator && location.protocol==='https:'){
    navigator.serviceWorker.register('/tEI7Mh.js').catch(()=>{});
  }
})();
