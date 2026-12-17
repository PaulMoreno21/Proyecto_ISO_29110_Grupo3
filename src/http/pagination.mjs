export function paginate(req,items,{size=10,key='page',anchor='results',focusId}={}){
  const count=items.length,pages=Math.max(1,Math.ceil(count/size));
  const raw=req.query[key];
  let page=typeof raw==='string'&&/^\d+$/.test(raw)?Number(raw):1;
  if(!Number.isSafeInteger(page))page=1;
  if(raw===undefined&&focusId){const index=items.findIndex(item=>String(item.id)===String(focusId));if(index>=0)page=Math.floor(index/size)+1;}
  page=Math.max(1,Math.min(pages,page));
  const href=n=>{const url=new URL(req.originalUrl,'http://pagination.local');url.searchParams.delete('item');url.searchParams.set(key,String(n));return url.pathname+url.search+'#'+anchor;};
  const numbers=[...new Set([1,pages,page-2,page-1,page,page+1,page+2].filter(n=>n>=1&&n<=pages))].sort((a,b)=>a-b);
  return {items:items.slice((page-1)*size,page*size),page,pages,count,start:count?(page-1)*size+1:0,end:Math.min(page*size,count),links:numbers.map(n=>({number:n,href:href(n)})),previous:page>1?href(page-1):null,next:page<pages?href(page+1):null};
}

// Keep full collections for calculations, exports and comparison selectors.
export function renderPaged(req,res,view,locals){
  const plans={
    library:[['norms','pageNorms',18,'page','results']],
    scopes:[['scopes','pageScopes',9,'page','results']],
    norm:[['norm.items','pageItems',10,'page','checklist']],
    evaluation:[['evaluation.items','pageItems',100,'page','checklist']],
    dashboard:[['rows','pageRows',10,'norm_page','norm-results'],['gaps','pageGaps',10,'gap_page','gap-results']],
    history:[['history','pageHistory',10,'page','results']],
    'admin/catalog':[['rows','pageRows',15,'page','results']],
    'admin/users':[['users','pageUsers',15,'page','results']],
    'admin/scopes':[['scopes','pageScopes',12,'page','results']],
    compare:[['sources','pageSources',15,'page','results']]
  };
  if(view==='compare'){
    const all=[...new Set([...locals.left.items,...locals.right.items].map(i=>i.source_item_id))];
    locals.changes=Object.fromEntries(all.map(id=>[id,compareChange(locals.left.items.find(i=>i.source_item_id===id),locals.right.items.find(i=>i.source_item_id===id))]));
    const changed=all.filter(id=>locals.changes[id].kind!=='same');
    locals.changeSummary={total:all.length,changed:changed.length,improved:changed.filter(id=>locals.changes[id].kind==='improved').length,worsened:changed.filter(id=>locals.changes[id].kind==='worsened').length};
    locals.onlyChanges=req.query.changes==='1';
    locals.sources=locals.onlyChanges?changed:all;
  }
  locals.pagination={};
  for(const [field,name,size,key,anchor] of plans[view]||[]){
    let items=field.split('.').reduce((value,k)=>value[k],locals);
    if(view==='norm'||view==='evaluation'){
      const record=locals[view==='norm'?'norm':'evaluation'];
      items=record.sections.flatMap(section=>items.filter(item=>item.section_id===section.id));
    }
    const page=paginate(req,items,{size,key,anchor,focusId:view==='evaluation'?req.query.item:null});
    locals[name]=page.items;locals.pagination[name]=page;
  }
  return res.render(view,locals);
}

export function contextReturn(req,baseUrl){
  const candidate=req.body.return_to||req.get('Referer');
  if(typeof candidate!=='string'||/[\\\r\n]/.test(candidate))return '/scopes';
  try{
    const url=new URL(candidate,baseUrl);
    if(url.origin!==new URL(baseUrl).origin||!/^\/(library|map|norms|scopes|evaluations|admin)(\/|$)/.test(url.pathname))return '/scopes';
    return url.pathname+url.search+url.hash;
  }catch{return '/scopes';}
}

// C vale 2, P 1 y NC 0. NA, sin respuesta o ítems fuera de alcance se informan como «Cambió», sin dirección.
const SCORE={C:2,P:1,NC:0};
export function compareChange(before,after){
  const a=before?.response?.value??null,b=after?.response?.value??null;
  const textChanged=Boolean(before&&after&&before.statement!==after.statement);
  if(a===b&&!textChanged)return {kind:'same',label:'Sin cambio'};
  if(a in SCORE&&b in SCORE&&a!==b)return SCORE[b]>SCORE[a]?{kind:'improved',label:'Mejoró'}:{kind:'worsened',label:'Empeoró'};
  return {kind:'changed',label:a===b?'Texto modificado':'Cambió'};
}
