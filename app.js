/* Easy-TIN app: ritorno agli strumenti, avviso senza rete, avviso di nuova versione. Non tocca dati ne' calcoli. */
(()=>{
const me=document.currentScript,p=me.dataset.p,v=me.dataset.v,d=me.dataset.d;
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
const st=document.createElement('style');
st.textContent='#et-app{position:sticky;top:0;z-index:9999;display:flex;align-items:center;gap:12px;background:#fff;border-bottom:1px solid #dfe3ea;padding:calc(4px + env(safe-area-inset-top)) 12px 4px;font:600 15px Lexend,Arial,sans-serif;color:#2b2b2e}#et-app a,#et-app button{display:inline-flex;align-items:center;min-height:44px;color:#1f55b5;text-decoration:none;font:inherit;background:none;border:0;padding:0 4px;cursor:pointer}#et-app span{margin-left:auto;font-weight:500;font-size:13px;color:#8a4b00;text-align:right}#et-app[hidden]{display:none}@media print{#et-app{display:none}}';
document.head.append(st);
const b=document.createElement('div');b.id='et-app';
if(p!=='index')b.innerHTML='<a href="index.html">‹ Strumenti</a>';else b.hidden=true;
const m=document.createElement('span');m.setAttribute('role','status');b.append(m);document.body.prepend(b);
const dici=(t,nuova)=>{m.textContent=t;if(nuova){const x=document.createElement('button');x.textContent='Aggiorna';x.onclick=()=>location.reload();m.append(' ',x)}b.hidden=p==='index'&&!t};
const controlla=()=>fetch('versione.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw 0;return r.json()})
 .then(j=>{if(j.v===v)dici('');else{dici('Nuova versione del '+j.d,true);navigator.serviceWorker&&navigator.serviceWorker.getRegistration().then(r=>r&&r.update()).catch(()=>{})}})
 .catch(()=>dici('Senza rete: versione del '+d));
controlla();addEventListener('online',controlla);addEventListener('offline',controlla);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)controlla()});
/* bottone di installazione: solo nel portale aperto dal browser, mai dentro l'app gia' installata */
const dentro=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const inst=document.getElementById('easytin-installa');
if(inst&&dentro())inst.hidden=true;
else if(inst){
 let invito=null;
 const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 const t=document.createElement('p');t.id='et-inst-nota';t.setAttribute('role','status');t.hidden=true;inst.after(t);
 inst.removeAttribute('target');inst.setAttribute('role','button');
 const nota=x=>{t.hidden=!x;t.textContent=x};
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();invito=e;nota('')});
 addEventListener('appinstalled',()=>{inst.hidden=true;nota('App installata: la trovi tra le icone del telefono.')});
 inst.onclick=async e=>{e.preventDefault();
  if(invito){const x=invito;invito=null;x.prompt();await x.userChoice.catch(()=>{});return}
  nota(ios?'Su iPhone e iPad: tocca Condividi (il quadrato con la freccia in su), poi “Aggiungi alla schermata Home”.':'Il browser non permette l’installazione diretta: apri il menu ⋮ e scegli “Installa app” o “Aggiungi a schermata Home”. Se l’hai già installata, apri Easy-TIN dalla sua icona.')};
}
/* gli strumenti si aprono dentro l'app, i siti esterni fuori */
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(a&&a.origin===location.origin&&a.target==='_blank')a.removeAttribute('target')},true);
})();
