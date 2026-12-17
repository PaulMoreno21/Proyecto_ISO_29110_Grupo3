import {test,expect} from '@playwright/test';
import {fixture,PASSWORD} from './helpers.mjs';
let f,cleanup;
test.beforeAll(async()=>{f=await fixture({after:fn=>{cleanup=fn;}});f.config.baseUrl=f.base;});
test.afterAll(async()=>{await cleanup?.();});
async function openStep(card){await card.locator('.step-details').evaluate(d=>{d.open=true;});}
async function login(page,email='docente@iso-guia.local'){await page.goto(f.base+'/login');await page.getByLabel('Correo electrónico').fill(email);await page.getByLabel('Contraseña',{exact:true}).fill(PASSWORD);await page.getByRole('button',{name:/Iniciar sesión/}).click();await expect(page.getByRole('heading',{name:'Explora las normas de tu proyecto',exact:true})).toBeVisible();}
test('library, map, two clicks, evidence, dashboard, history and admin',async({page})=>{await login(page);await expect(page.locator('.norm-card')).toHaveCount(14);await page.getByRole('link',{name:/Organizaciones y proyectos/}).click();const scope=page.locator('article').filter({hasText:'Andina Software Demo'});await scope.getByRole('button',{name:'Seleccionar ámbito'}).click();await expect(page).toHaveURL(f.base+'/scopes');await page.getByRole('link',{name:/Biblioteca de normas/}).click();await page.getByLabel('Buscar por palabra clave').fill('5-1-2');await page.getByRole('button',{name:'Buscar',exact:true}).click();await page.getByRole('link',{name:'Guía del Perfil Básico',exact:true}).click();await page.getByRole('link',{name:/Abrir última evaluación/}).click();const item=page.locator('.response-card').first();await openStep(item);await item.getByRole('radio',{name:'Parcial',exact:true}).check();await expect(item.getByRole('status')).toContainText('Respuesta guardada');await page.reload();await openStep(item);await item.locator('.evidence-form>summary').click();await item.getByLabel('Enlace HTTP/HTTPS').fill('https://www.iso.org/standard/51153.html');await item.getByRole('button',{name:'Guardar enlace'}).click();await expect(page.getByRole('heading',{name:'Lista de verificación',exact:true})).toBeVisible();await page.getByRole('link',{name:'Ver tablero',exact:true}).click();await expect(page.getByRole('heading',{name:'Tablero de aplicación',exact:true})).toBeVisible();await expect(page.getByRole('heading',{name:'Brechas y acciones de mejora'})).toBeVisible();await page.getByRole('link',{name:/Ver historial/}).click();await expect(page.getByRole('heading',{name:'Historial de evaluaciones',exact:true})).toBeVisible();await page.getByRole('link',{name:/Administración/}).click();await page.getByRole('link',{name:/Usuarios, roles/}).click();await expect(page.getByRole('heading',{name:'Usuarios y permisos'})).toBeVisible();await page.getByRole('link',{name:/Mapa de la familia/}).click();await expect(page.locator('.map-node')).toHaveCount(14);});
test('keyboard entry, consultant controls and mobile library',async({page})=>{await page.setViewportSize({width:390,height:844});await page.goto(f.base+'/login');await page.keyboard.press('Tab');await expect(page.getByRole('link',{name:'Ir al contenido'})).toBeFocused();await login(page,'consultor@iso-guia.local');await expect(page.getByRole('link',{name:/Administración/})).toHaveCount(0);await page.getByRole('link',{name:/Organizaciones y proyectos/}).click();await expect(page.locator('article')).toHaveCount(1);await page.locator('article').getByRole('link',{name:/Ver tablero/}).click();await page.getByRole('link',{name:/#1/}).click();await expect(page.getByRole('button',{name:'Cerrar evaluación'})).toHaveCount(0);await expect(page.getByRole('radio').first()).toBeDisabled();});

test('scoped return, phase checklist, autosave, evidence and admin pagination',async({page})=>{
  await login(page);
  const norm=f.db.prepare('SELECT id FROM norms WHERE code=?').get('5-1-2');
  await page.goto(`${f.base}/norms/${norm.id}?page=2`);
  await page.getByRole('button',{name:'Seleccionar ámbito',exact:true}).click();
  await expect(page).toHaveURL(`${f.base}/norms/${norm.id}?page=2`);
  await expect(page.getByText('Ámbito seleccionado',{exact:false})).toBeVisible();
  await page.getByRole('link',{name:/Abrir última evaluación/}).click();
  await expect(page.locator('.response-card')).toHaveCount(67);
  const item=page.locator('.response-card:visible').nth(3);const itemId=await item.getAttribute('id');
  await openStep(item);
  await item.getByRole('radio',{name:'Parcial',exact:true}).check();
  await expect(item.getByRole('status')).toContainText('Respuesta guardada');
  await page.reload();
  await openStep(page.locator('#'+itemId));
  await expect(page.locator('#'+itemId).getByRole('radio',{name:'Parcial',exact:true})).toBeChecked();
  await page.locator('#'+itemId).locator('.response-details>summary').click();
  await expect(page.locator('#'+itemId).getByLabel(/Responsable/)).toBeVisible();
  await page.locator('#'+itemId).locator('.response-details>summary').click();
  await page.locator('#'+itemId).locator('.evidence-form>summary').click();
  await page.locator('#'+itemId).getByLabel('Enlace HTTP/HTTPS').fill('https://www.iso.org/standard/51153.html');
  await page.locator('#'+itemId).getByRole('button',{name:'Guardar enlace'}).click();
  await expect(page).toHaveURL(/\?item=\d+#item-/);
  await expect(page.locator('#'+itemId)).toBeVisible();
  await page.screenshot({path:'artifacts/test-results/paginacion_evaluacion.png',fullPage:true});
  await page.goto(f.base+'/admin/catalog/items?page=2');
  await expect(page.locator('tbody tr')).toHaveCount(15);
  await expect(page.getByRole('navigation',{name:'Páginas de resultados'}).first().getByRole('link',{name:'Anterior',exact:true})).toBeVisible();
});

test('compact details expose required NA justification and persist it',async({page})=>{
  await login(page);
  const evaluation=f.db.prepare('SELECT e.id FROM evaluations e JOIN norms n ON n.id=e.norm_id WHERE n.code=? ORDER BY e.id LIMIT 1').get('5-1-2');
  await page.goto(`${f.base}/evaluations/${evaluation.id}`);
  const item=page.locator('.response-card').first();
  await openStep(item);
  const details=item.locator('.response-details');
  await expect(details).not.toHaveAttribute('open','');
  await details.locator('summary').click();
  await expect(item.locator('.task-description')).toBeVisible();
  await item.getByLabel('Observación (obligatoria para No aplica)').fill('');
  await details.locator('summary').click();
  await item.getByRole('radio',{name:'No aplica',exact:true}).check();
  await expect(item.getByRole('status')).toContainText('Justifica');
  await expect(item.getByLabel('Observación (obligatoria para No aplica)')).toBeVisible();
  await item.getByLabel('Observación (obligatoria para No aplica)').fill('Justificación de prueba: no aplica al escenario simulado.');
  await item.getByRole('button',{name:'Guardar respuesta y detalle'}).click();
  await expect(item.getByRole('status')).toContainText('Respuesta guardada');
  await page.reload();
  await openStep(item);
  await expect(item.getByRole('radio',{name:'No aplica',exact:true})).toBeChecked();
  await page.setViewportSize({width:390,height:844});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});

test('first answer reveals evidence immediately and accepts a file without a manual reload',async({page})=>{
  await login(page);
  const pending=f.db.prepare('SELECT i.id,i.evaluation_id FROM evaluation_items i LEFT JOIN responses r ON r.evaluation_item_id=i.id JOIN evaluations e ON e.id=i.evaluation_id WHERE r.id IS NULL AND e.lifecycle=? ORDER BY i.id LIMIT 1').get('draft');
  await page.goto(`${f.base}/evaluations/${pending.evaluation_id}?item=${pending.id}`);
  const item=page.locator(`#item-${pending.id}`);
  await openStep(item);
  await expect(item.getByLabel(/Archivo \(PDF/)).toBeDisabled();
  let navigations=0;
  page.on('framenavigated',frame=>{if(frame===page.mainFrame())navigations++;});
  await item.getByRole('radio',{name:'Parcial',exact:true}).check();
  await expect(item.getByRole('status')).toContainText('Respuesta guardada');
  await item.locator('.evidence-form').evaluate(d=>{d.open=true;});
  await expect(item.getByLabel('Enlace HTTP/HTTPS')).toBeEnabled();
  await expect(item.getByLabel(/Archivo \(PDF/)).toBeVisible();
  expect(navigations).toBe(0);
  await item.getByLabel(/Archivo \(PDF/).setInputFiles({name:'evidencia_inmediata.txt',mimeType:'text/plain',buffer:Buffer.from('Evidencia ficticia de prueba automatizada.')});
  await item.getByRole('button',{name:'Adjuntar archivo'}).click();
  await item.locator('.evidence-form>summary').click();
  await expect(item.getByRole('link',{name:'evidencia_inmediata.txt'})).toBeVisible();
});
