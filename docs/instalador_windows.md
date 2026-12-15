# Instalación para Windows sin Docker

## Requisitos

Windows 10/11 de 64 bits (x64), navegador actualizado y al menos 5 GiB libres. El paquete contiene Node.js 24.15.0, SQLite y las dependencias de ejecución. No requiere Docker, npm, Node.js instalado por separado ni permisos de administrador. No se instala un servicio de Windows. La aplicación se ejecuta mientras la sesión del usuario permanece abierta.

La instalación y las funciones locales pueden utilizarse sin internet. Los enlaces a fuentes oficiales sí requieren conexión. Este paquete es una distribución ZIP con instalación asistida por comandos; no es un asistente MSI o EXE firmado.

## Instalar

1. Copiar `ISO-Guia-29110-Windows-x64.zip` al equipo del docente.
2. Pulsar **Extraer todo**. No ejecutar el instalador dentro de la vista comprimida del ZIP.
3. Abrir la carpeta extraída y ejecutar **Instalar.cmd**. Esperar hasta ver «Instalación lista». Si una política institucional bloquea scripts o ejecutables, solicitar al responsable del equipo la autorización correspondiente.
4. Ejecutar el acceso **Iniciar ISO-Guia 29110** del escritorio o del menú Inicio. También se puede abrir `%LOCALAPPDATA%\ISO-Guia-29110\Iniciar.cmd`.
5. El navegador abre la dirección local configurada. Se intenta el puerto 3000 y, si Windows lo reserva o está ocupado, se elige otro disponible (3800, 8080 o uno asignado por Windows). Utilizar la dirección que abre el acceso Iniciar; no escribir un puerto anterior manualmente.

| Usuario | Rol | Contraseña inicial de demostración |
| --- | --- | --- |
| docente@iso-guia.local | Administrador | Demo-segura-29110! |
| evaluador@iso-guia.local | Evaluador | Demo-segura-29110! |
| consultor@iso-guia.local | Consultor | Demo-segura-29110! |

Las contraseñas son públicas y solo sirven para la demostración local. El instalador genera una clave de sesión aleatoria por instalación. La base de datos se crea desde las fuentes de demostración: no se distribuye la base personal del desarrollador.

## Iniciar, detener y conservar datos

**Iniciar ISO-Guia 29110** ejecuta el servidor en segundo plano y abre el navegador. Si ya está iniciado, abre la misma aplicación sin crear otro servidor. Cerrar el navegador no detiene el servidor.

**Detener ISO-Guia 29110** cierra el servidor de forma controlada, libera el bloqueo de SQLite y conserva los datos. Detener antes de respaldar, reinstalar o actualizar. No finalizar `node.exe` de forma forzada.

Carpeta de instalación por usuario: `%LOCALAPPDATA%\ISO-Guia-29110`.

| Ruta dentro de la instalación | Contenido |
| --- | --- |
| datos | SQLite, evidencias, reportes y registros de la aplicación |
| app/.env | Configuración y clave de sesión; no compartir |
| runtime | Node.js incluido y su licencia |
| servicio.log | Registro del inicio y cierre del servidor local |
| respaldos | Copias previas a reinstalaciones o actualizaciones |

La aplicación escucha únicamente en la interfaz local: no publica una URL accesible desde otros equipos. Cada usuario de Windows tiene su propia instalación y sus propios datos.

El instalador selecciona un puerto disponible. Si deja de estar disponible en un inicio posterior, el lanzador selecciona otro, respalda `.env` y actualiza juntos `PORT` y `APP_BASE_URL`. Se conservan los demás ajustes y los datos. La ventana de inicio indica la dirección correcta y el navegador se abre automáticamente en ella.

## Reinstalar, actualizar o retirar

Con la aplicación detenida, ejecutar `Instalar.cmd` de un nuevo paquete. Se valida la integridad de los archivos, se crea un respaldo previo si existe una base, se conserva `.env`, se aplican las migraciones y se conservan los datos. La demostración se carga solo al crear la base; no se vuelven a imponer respuestas o contraseñas sobre una instalación existente. Si falla el mantenimiento, no iniciar hasta revisar el error y el respaldo; no se promete reversión automática.

Para retirar la aplicación, detenerla y copiar los datos o crear un respaldo si se desean conservar. Después se pueden eliminar manualmente la carpeta de instalación y los accesos del escritorio y del menú Inicio. Eliminar `datos` elimina usuarios, evaluaciones y evidencias. No se incluye eliminación automática de datos.

## Problemas comunes

- **Puerto ocupado:** detener la otra instancia. Para utilizar otro puerto, con el sistema detenido editar `app/.env` y cambiar tanto `PORT` como `APP_BASE_URL`, conservando el host `127.0.0.1`. Reiniciar.
- **Acceso al puerto denegado (EACCES):** Windows puede reservar rangos de puertos aunque no haya otro proceso escuchando. Consultar `netsh interface ipv4 show excludedportrange protocol=tcp` y elegir un puerto fuera de esos rangos. Por ejemplo, si el 3800 está disponible, configurar `PORT=3800` y `APP_BASE_URL=http://127.0.0.1:3800`. No hace falta eliminar las reservas de Windows. El acceso Iniciar utiliza la dirección configurada.
- **Origen inválido:** utilizar la dirección exacta de `APP_BASE_URL`, sin intercambiar `localhost` y `127.0.0.1`.
- **Bloqueo tras un cierre inesperado:** verificar que el sistema esté detenido. Esperar al menos 15 segundos. En PowerShell, desde la carpeta de instalación, se puede utilizar la recuperación existente, que comprueba PID, equipo y token antes de retirar la marca:

```powershell
$owner = Get-Content .\datos\.installation.lock\owner.json -Raw | ConvertFrom-Json
.\runtime\node.exe .\app\scripts\unlock.mjs --confirm-service-stopped --token $owner.token
```

- **No abre el navegador:** abrir manualmente la dirección indicada y consultar `servicio.log`.
- **No admite archivos de evidencia:** comprobar el espacio libre; se reserva como mínimo 1 GiB y la cuota de evidencias predeterminada es 2 GiB.

## Reconstruir el paquete (equipo de desarrollo)

Desde el repositorio, ejecutar `npm ci --ignore-scripts` y `npm run installer:windows`. La construcción requiere internet para descargar la distribución oficial de Node.js y las dependencias npm. Se comprueba el SHA-256 contra `SHASUMS256.txt` descargado por HTTPS desde nodejs.org; esto no equivale a una firma de código del instalador. La licencia de Node.js y las de las dependencias se incluyen en el paquete.

El resultado es `entregables/ISO-Guia-29110-Windows-x64.zip`, acompañado por su SHA-256. Los archivos de configuración privada, bases locales, documentos ISO protegidos y dependencias de desarrollo se excluyen del paquete. Las fuentes editables del instalador están en `installer/windows` y `scripts/build-windows-installer.mjs`.
