param(
    [string]$JavaHome = "$env:USERPROFILE\.jdks\jbr-21.0.11",
    [string]$Sdk = "$env:LOCALAPPDATA\Android\Sdk",
    [string]$GradleLib = ""
)
$ErrorActionPreference = "Stop"
if (!$GradleLib) {
    $gradle = Get-ChildItem "$env:USERPROFILE\.gradle\wrapper\dists\gradle-8.11.1-all" -Recurse -Filter gradle.bat | Select-Object -First 1
    if (!$gradle) { throw "Gradle 8.11.1 introuvable. Indiquez -GradleLib." }
    $GradleLib = Join-Path (Split-Path (Split-Path $gradle.FullName)) "lib"
}
$platform = Get-ChildItem (Join-Path $Sdk "platforms") -Directory | Where-Object { Test-Path (Join-Path $_.FullName "android.jar") } | Sort-Object Name -Descending | Select-Object -First 1
if (!$platform) { throw "Plateforme Android introuvable." }
$androidJar = Join-Path $platform.FullName "android.jar"
$tools = Get-ChildItem (Join-Path $Sdk "build-tools") -Directory | Sort-Object Name -Descending | Select-Object -First 1
if (!$tools) { throw "Android build-tools introuvables." }
$java = Join-Path $JavaHome "bin\java.exe"
$jar = Join-Path $JavaHome "bin\jar.exe"
$keytool = Join-Path $JavaHome "bin\keytool.exe"
function Invoke-BuildTool([string]$Executable, [string[]]$Arguments) {
    & $Executable @Arguments
    if ($LASTEXITCODE -ne 0) { throw "Échec de $Executable ($LASTEXITCODE)" }
}
$out = Join-Path $PSScriptRoot "offline-build"
$temp = Join-Path $PSScriptRoot ".temp\offline"
New-Item -ItemType Directory -Force $out,$temp,(Join-Path $temp "classes"),(Join-Path $temp "dex") | Out-Null
$env:JAVA_HOME = $JavaHome
$env:PATH = (Join-Path $JavaHome "bin") + ";" + $env:PATH
$manifest = Get-Content -Raw (Join-Path $PSScriptRoot "app\src\main\AndroidManifest.xml")
$manifest.Replace("<manifest ", '<manifest package="app.blazt.directory" ') | Set-Content -Encoding utf8 (Join-Path $temp "AndroidManifest.xml")
$aapt = Join-Path $tools.FullName "aapt2.exe"
Invoke-BuildTool $aapt @("compile","--dir",(Join-Path $PSScriptRoot "app\src\main\res"),"-o",(Join-Path $temp "resources.zip"))
Invoke-BuildTool $aapt @("link","-I",$androidJar,"--manifest",(Join-Path $temp "AndroidManifest.xml"),"--java",(Join-Path $temp "generated"),"--min-sdk-version","26","--target-sdk-version","35","--version-code","1","--version-name","1.0","-o",(Join-Path $temp "base.apk"),(Join-Path $temp "resources.zip"))
$javac = Join-Path $JavaHome "bin\javac.exe"
Invoke-BuildTool $javac @("-d",(Join-Path $temp "classes"),(Join-Path $temp "generated\app\blazt\directory\R.java"))
$stdlib = Join-Path $GradleLib "kotlin-stdlib-2.0.20.jar"
Invoke-BuildTool $java @("-cp",(Join-Path $GradleLib "*"),"org.jetbrains.kotlin.cli.jvm.K2JVMCompiler","-no-stdlib","-no-reflect","-jvm-target","17","-classpath","$androidJar;$stdlib;$(Join-Path $temp "classes")","-d",(Join-Path $temp "classes"),(Join-Path $PSScriptRoot "app\src\main\java"))
Invoke-BuildTool $jar @("cf",(Join-Path $temp "classes.jar"),"-C",(Join-Path $temp "classes"),".")
Invoke-BuildTool (Join-Path $tools.FullName "d8.bat") @("--lib",$androidJar,"--min-api","26","--output",(Join-Path $temp "dex"),(Join-Path $temp "classes.jar"),$stdlib)
Add-Type -AssemblyName System.IO.Compression.FileSystem
$apk = Join-Path $temp "base.apk"
$zip = [System.IO.Compression.ZipFile]::Open($apk,[System.IO.Compression.ZipArchiveMode]::Update)
try {
    Get-ChildItem (Join-Path $temp "dex") -Filter "*.dex" | ForEach-Object {
        [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip,$_.FullName,$_.Name) | Out-Null
    }
} finally { $zip.Dispose() }
$aligned = Join-Path $temp "aligned.apk"
Invoke-BuildTool (Join-Path $tools.FullName "zipalign.exe") @("-f","4",$apk,$aligned)
$keystore = Join-Path $PSScriptRoot ".temp\debug.keystore"
if (!(Test-Path $keystore)) {
    Invoke-BuildTool $keytool @("-genkeypair","-keystore",$keystore,"-storepass","android","-keypass","android","-alias","androiddebugkey","-keyalg","RSA","-keysize","2048","-validity","10000","-dname","CN=Android Debug,O=Android,C=US")
}
$final = Join-Path $out "BLAZT-debug.apk"
Invoke-BuildTool (Join-Path $tools.FullName "apksigner.bat") @("sign","--ks",$keystore,"--ks-key-alias","androiddebugkey","--ks-pass","pass:android","--key-pass","pass:android","--out",$final,$aligned)
Invoke-BuildTool (Join-Path $tools.FullName "apksigner.bat") @("verify","--verbose",$final)
Write-Output "APK vérifié : $final"
