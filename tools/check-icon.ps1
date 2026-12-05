Add-Type -AssemblyName System.Drawing

function Get-IconInfo([string]$path) {
    try {
        $ico = [System.Drawing.Icon]::ExtractAssociatedIcon($path)
        if ($ico -eq $null) { return "KHONG lay duoc icon" }
        $bmp = $ico.ToBitmap()
        return "$($ico.Width)x$($ico.Height) px, $($bmp.Width)x$($bmp.Height) px"
    } catch {
        return "LOI: $($_.Exception.Message)"
    }
}

Write-Output "=== Icon trong exe app ==="
Get-IconInfo "c:\Users\admin\Desktop\hien monitor\app\Hien-monitor.exe"

Write-Output ""
Write-Output "=== Icon trong exe trong win-unpacked ==="
Get-IconInfo "c:\Users\admin\Desktop\hien monitor\dist\win-unpacked\Hien-monitor.exe"

Write-Output ""
Write-Output "=== Icon trong installer ==="
Get-IconInfo "c:\Users\admin\Desktop\hien monitor\dist\Hien-monitor-Setup-1.5.8.exe"

Write-Output ""
Write-Output "=== So sanh voi icon.png goc ==="
$img = [System.Drawing.Image]::FromFile("c:\Users\admin\Desktop\hien monitor\icon.png")
Write-Output "icon.png: $($img.Width)x$($img.Height)"
$img.Dispose()