Add-Type -AssemblyName System.Drawing

$out = "c:\Users\admin\Desktop\hien monitor\tools\_icon-compare"
New-Item -ItemType Directory -Force -Path $out | Out-Null

$targets = @{
    "app-exe"        = "c:\Users\admin\Desktop\hien monitor\app\Hien-monitor.exe"
    "win-unpacked"   = "c:\Users\admin\Desktop\hien monitor\dist\win-unpacked\Hien-monitor.exe"
    "installer"      = "c:\Users\admin\Desktop\hien monitor\dist\Hien-monitor-Setup-1.5.8.exe"
}

foreach ($k in $targets.Keys) {
    $ico = [System.Drawing.Icon]::ExtractAssociatedIcon($targets[$k])
    if ($ico -eq $null) { Write-Output "$k : khong lay duoc"; continue }
    $bmp = $ico.ToBitmap()
    $big = New-Object System.Drawing.Bitmap 256, 256
    $g = [System.Drawing.Graphics]::FromImage($big)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.DrawImage($bmp, 0, 0, 256, 256)
    $g.Dispose()
    $big.Save("$out\$k.png", [System.Drawing.Imaging.ImageFormat]::Png)
    $big.Dispose(); $bmp.Dispose(); $ico.Dispose()
    Write-Output "$k -> $out\$k.png"
}

# Icon goc cua nguoi dung.
$src = [System.Drawing.Image]::FromFile("c:\Users\admin\Desktop\hien monitor\icon.png")
$small = New-Object System.Drawing.Bitmap 256, 256
$g = [System.Drawing.Graphics]::FromImage($small)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.DrawImage($src, 0, 0, 256, 256)
$g.Dispose()
$small.Save("$out\icon-goc.png", [System.Drawing.Imaging.ImageFormat]::Png)
$small.Dispose(); $src.Dispose()
Write-Output "icon-goc -> $out\icon-goc.png"