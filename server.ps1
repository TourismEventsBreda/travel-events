# Dev-Server für TEB-Website mit Live-Reload (PowerShell)
# Starten mit: .\server.ps1
# Falls Ausführungsrichtlinie blockiert: powershell -ExecutionPolicy Bypass -File .\server.ps1

$port = 8000
$root = $PSScriptRoot
$liveReloadScript = @'
<script>
(function() {
    var lastModified = null;
    function check() {
        var path = window.location.pathname;
        if (path === '/' || path === '') path = '/Home.html';
        fetch(path, { method: 'HEAD', cache: 'no-store' })
            .then(function(r) {
                var mod = r.headers.get('Last-Modified');
                if (lastModified && lastModified !== mod) location.reload();
                lastModified = mod;
            }).catch(function(){});
    }
    setInterval(check, 1000);
})();
</script>
'@

$mimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".js"   = "application/javascript"
    ".json" = "application/json"
    ".png"  = "image/png"
    ".jpg"  = "image/jpeg"
    ".jpeg" = "image/jpeg"
    ".gif"  = "image/gif"
    ".webp" = "image/webp"
    ".svg"  = "image/svg+xml"
    ".ico"  = "image/x-icon"
    ".woff" = "font/woff"
    ".woff2"= "font/woff2"
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()

$url = "http://localhost:$port"
Write-Host "`n  🚀  Dev-Server läuft auf $url" -ForegroundColor White
Write-Host "  📁  Ordner: $root"
Write-Host "  🔄  Live-Reload aktiv (prüft jede Sekunde)`n"
Write-Host "  Drücke Strg+C zum Beenden.`n"

Start-Process $url

while ($listener.IsListening) {
    try {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response

        # Route: / -> Home.html
        $localPath = $request.Url.LocalPath
        if ($localPath -eq '/') { $localPath = '/Home.html' }

        $filePath = Join-Path $root ($localPath.TrimStart('/') -replace '/', '\')

        if (Test-Path $filePath -PathType Leaf) {
            $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
            $mime = $mimeTypes[$ext]
            if (-not $mime) { $mime = "application/octet-stream" }

            $response.Headers.Add("Cache-Control", "no-cache, no-store, must-revalidate")
            $response.ContentType = $mime

            if ($ext -eq ".html") {
                $html = [System.IO.File]::ReadAllText($filePath, [System.Text.Encoding]::UTF8)
                if ($html -match '</body>') {
                    $html = $html -replace '</body>', ($liveReloadScript + '</body>')
                }
                $bytes = [System.Text.Encoding]::UTF8.GetBytes($html)
            } else {
                $bytes = [System.IO.File]::ReadAllBytes($filePath)
            }

            $response.ContentLength64 = $bytes.Length
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
            $status = 200
        } else {
            $status = 404
            $bytes = [System.Text.Encoding]::UTF8.GetBytes("404 - Nicht gefunden: $localPath")
            $response.ContentType = "text/plain; charset=utf-8"
            $response.ContentLength64 = $bytes.Length
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
        }

        $response.StatusCode = $status
        $response.OutputStream.Close()

        if ($status -eq 200) { Write-Host "  200  $localPath" -ForegroundColor Green }
        else { Write-Host "  $status  $localPath" -ForegroundColor Red }
    } catch {
        # Listener beim Beenden abfangen
    }
}
