const adsterraZones={
 banner468:{key:'0ab8bca839f712f79acda0ab361eb730',width:468,height:60},
 box300:{key:'a52588f5baa2828f9aa1cbf550523ebd',width:300,height:250},
 rail600:{key:'8941d5f8da3639fe3ebad92b1d2e4abb',width:160,height:600},
 rail300:{key:'7ae54c7c00284bc3bda6df19a2c5e183',width:160,height:300},
 banner320:{key:'1ab06585765ddf15727f29d0fcba9b91',width:320,height:50},
 banner728:{key:'db0232abaa8ed93887bf972180a0d1e7',width:728,height:90}
};
let adsterraQueue=Promise.resolve();
function loadAdsterraSlot(slot){
 const zone=adsterraZones[slot?.dataset.adsterraZone];if(!slot||!zone)return;
 const holder=document.createElement('div');holder.className='ad-embed';holder.style.cssText=`position:absolute;left:50%;top:0;width:${zone.width}px;height:${zone.height}px;transform-origin:top center`;
 const fit=()=>{const scale=Math.min(1,(slot.clientWidth||innerWidth-24)/zone.width);holder.style.transform=`translateX(-50%) scale(${scale})`;slot.style.height=`${Math.ceil(zone.height*scale)}px`};
 slot._adResizeObserver?.disconnect();slot.classList.add('ad-loaded');slot.style.position='relative';slot.style.minHeight='0';slot.replaceChildren(holder);fit();
 if('ResizeObserver'in window){slot._adResizeObserver=new ResizeObserver(fit);slot._adResizeObserver.observe(slot)}
 slot.dataset.impression=String((Number(slot.dataset.impression)||0)+1);
 adsterraQueue=adsterraQueue.then(()=>new Promise(resolve=>{window.atOptions={key:zone.key,format:'iframe',height:zone.height,width:zone.width,params:{}};const script=document.createElement('script');script.dataset.cfasync='false';script.src=`https://bauval.org/22/${zone.key}`;script.async=false;let finished=false;const done=()=>{if(finished)return;finished=true;resolve()};script.onload=done;script.onerror=done;holder.appendChild(script)}));
}
window.loadAdsterraSlot=loadAdsterraSlot;
function responsiveBanner(slot){const width=slot.clientWidth||innerWidth;if(width>=728)return'banner728';if(width>=468)return'banner468';return'banner320'}
document.querySelectorAll('[data-adsterra-zone="auto-banner"], [data-blog-leaderboard]').forEach(slot=>slot.dataset.adsterraZone=responsiveBanner(slot));
document.querySelectorAll('[data-adsterra-zone]').forEach(loadAdsterraSlot);
const social=document.createElement('script');social.dataset.cfasync='false';social.src='https://bauval.org/14/be913b773e75bfb248aa68f4d5a7dc23';document.body.appendChild(social);
