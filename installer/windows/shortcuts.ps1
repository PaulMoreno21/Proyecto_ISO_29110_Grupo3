$ErrorActionPreference = 'Stop'
$installDir = $env:ISO_GUIA_INSTALL_DIR
$shell = New-Object -ComObject WScript.Shell
$desktop = [Environment]::GetFolderPath('Desktop')
$startMenu = Join-Path ([Environment]::GetFolderPath('Programs')) 'ISO-Guia 29110'
New-Item -ItemType Directory -Path $startMenu -Force | Out-Null
foreach ($entry in @(@('Iniciar', 'Iniciar ISO-Guia 29110'), @('Detener', 'Detener ISO-Guia 29110'))) {
    foreach ($folder in @($desktop, $startMenu)) {
        $shortcut = $shell.CreateShortcut((Join-Path $folder ($entry[1] + '.lnk')))
        $shortcut.TargetPath = Join-Path $installDir ($entry[0] + '.cmd')
        $shortcut.WorkingDirectory = $installDir
        $shortcut.Description = 'ISO-Guia 29110 - aplicacion local'
        $shortcut.Save()
    }
}
