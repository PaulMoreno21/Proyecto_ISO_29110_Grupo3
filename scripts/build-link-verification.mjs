// Registra en seed/catalog.json la verificación manual de enlaces del 13-dic-2026.
// Método: navegador, búsqueda «29110» en IEC Webstore (tienda oficial que vende las normas ISO/IEC
// del JTC 1), incluyendo publicaciones reemplazadas. Las fichas de iso.org muestran una verificación
// anti-bots (Cloudflare, HTTP 403) a clientes automatizados, por lo que el equipo debe abrirlas a mano.
// El tipo de acceso se toma del precio publicado: CHF 0 = gratuito; precio > 0 = de pago.
import fs from 'node:fs';
const CHECKED='2026-12-13T23:59:00.000Z';
const IEC='https://webstore.iec.ch/en/publication/';
// código: [id IEC, precio CHF, estado observado, edición publicada]
const V={
'1-1':['95156',0,'vigente','2024, edición 1.0'],
'1-2':['95155',0,'vigente','2024, edición 1.0'],
'2-1':['23686',159,'vigente','2015, edición 1.0'],
'3-1':['66949',227,'vigente','2020, edición 2.0 (informe técnico)'],
'3-2':['63070',135,'vigente','2018, edición 1.0'],
'4-1':['63001',100,'vigente','2018, edición 2.0'],
'5-1-1':['11346',67,'reemplazada el 18-feb-2025 por ISO/IEC 29110-5-1-1:2025 (CHF 0)','2012, edición 1.0 (informe técnico)'],
'5-1-2':['11347',67,'reemplazada el 18-feb-2025 por ISO/IEC 29110-5-1-2:2025 (CHF 0)','2011, edición 1.0 (informe técnico)'],
'5-1-3':['60040',204,'vigente','2017, edición 1.0 (informe técnico)'],
'5-1-4':['63071',227,'vigente','2018, edición 1.0 (informe técnico)'],
'5-3':['62619',159,'vigente','2018, edición 1.0 (informe técnico)'],
'5-4':['109918',0,'vigente','2025, edición 1.0'],
'5-6-1':['23861',0,'vigente','2015, edición 1.0 (informe técnico)'],
'5-6-2':['11348',0,'vigente','2014, edición 1.0 (informe técnico)'],
};
const EXTRA={
'2-1':[{relation_type:'amendment',title:'Enmienda 1:2022 (IEC Webstore)',url:IEC+'75210',access_type:'paid',check_status:'ok',checked_at:CHECKED,note:'Verificación manual 13-dic-2026: ISO/IEC 29110-2-1:2015/AMD1:2022, «Update of references and editorial improvements», publicada el 31-mar-2022, CHF 18. No figuraba en el catálogo inicial.'}],
'3-2':[{relation_type:'amendment',title:'Enmienda 1:2025 (IEC Webstore)',url:IEC+'109498',access_type:'paid',check_status:'ok',checked_at:CHECKED,note:'Verificación manual 13-dic-2026: ISO/IEC 29110-3-2:2018/AMD1:2025, «Removal of requirement for 3-year recertification», publicada el 2-sep-2025, CHF 18.'}],
'5-1-1':[{relation_type:'supersedes',title:'Edición 2025 vigente (IEC Webstore)',url:IEC+'105847',access_type:'free',check_status:'ok',checked_at:CHECKED,note:'Verificación manual 13-dic-2026: ISO/IEC 29110-5-1-1:2025, edición 1.0, vigente, CHF 0 (gratuita).'}],
'5-1-2':[{relation_type:'supersedes',title:'Edición 2025 vigente (IEC Webstore)',url:IEC+'105848',access_type:'free',check_status:'ok',checked_at:CHECKED,note:'Verificación manual 13-dic-2026: ISO/IEC 29110-5-1-2:2025, edición 1.0, vigente, CHF 0 (gratuita).'}],
};
const file=new URL('../seed/catalog.json',import.meta.url);
const catalog=JSON.parse(fs.readFileSync(file,'utf8'));
let n=0;
for(const family of catalog.families)for(const norm of family.norms){
  const v=V[norm.code];if(!v)throw Error('Sin verificación: '+norm.code);
  const [id,price,state,edition]=v,access=price===0?'free':'paid';
  norm.access_type=access;
  norm.links=norm.links.filter(l=>!l.url.startsWith('https://webstore.iec.ch/'));
  for(const link of norm.links){
    if(link.url.includes('iso.org/standard/')){link.check_status='blocked';link.checked_at=CHECKED;
      link.note='La ficha de iso.org responde con una verificación anti-bots (HTTP 403) a clientes automatizados; abrirla en un navegador. La misma publicación se verificó en IEC Webstore. No se almacena ni redistribuye la norma.';
      if(link.relation_type==='supersedes')link.access_type='free';
      if(link.relation_type==='amendment')link.access_type='paid';
      if(link.relation_type==='official')link.access_type=access;}
    if(link.url.includes('spicenter.vse.cz')){link.check_status='ok';link.checked_at=CHECKED;
      link.note='Verificación manual 13-dic-2026: el PDF abre en el navegador (50 páginas); la comprobación automática había excedido el tiempo de espera. Material académico, no es una traducción oficial de ISO.';}
  }
  norm.links.push({relation_type:'related',title:'Ficha verificada en IEC Webstore',url:IEC+id,access_type:access,check_status:'ok',checked_at:CHECKED,
    note:`Verificación manual 13-dic-2026: ${edition}; ${state}; precio publicado CHF ${price}${price===0?' (gratuita)':''}.`});
  for(const extra of EXTRA[norm.code]||[])norm.links.push(extra);
  n++;
}
fs.writeFileSync(file,JSON.stringify(catalog,null,2)+'\n');
console.log('Normas actualizadas:',n);
