// Restore position after selecting a scope on the same screen, including query filters.
const positionKey='iso-scope-position';
try{
  const saved=JSON.parse(sessionStorage.getItem(positionKey)||'null');
  sessionStorage.removeItem(positionKey);
  if(saved&&saved.url===location.pathname+location.search)requestAnimationFrame(()=>scrollTo(0,saved.y));
}catch{}
for(const form of document.querySelectorAll('form[action="/context"]')){
  form.addEventListener('submit',()=>{
    try{sessionStorage.setItem(positionKey,JSON.stringify({url:location.pathname+location.search,y:scrollY}));}catch{}
  });
}
