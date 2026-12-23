# Fixes root-absolute links (href="/...") so the site works on GitHub Pages project URLs
# like https://thatanoslord.github.io/souad-final-files/ (deployed under a subpath).
$ErrorActionPreference = 'Stop'
$root = 'c:\Users\pc\Desktop\souad final files'

$utf8NoBom  = New-Object System.Text.UTF8Encoding($false)
$utf8WithBom = New-Object System.Text.UTF8Encoding($true)

$files = Get-ChildItem -Path $root -Recurse -Filter *.html -File
$changed = 0
foreach ($f in $files) {
    $rel    = $f.FullName.Substring($root.Length + 1)
    $depth  = $rel.Split('\').Count - 1          # root files = 0, ar/... en/... = 1
    $prefix = '../' * $depth                     # '' for root, '../' for ar/en
    $homePrefix = if ($depth -gt 0) { '../' } else { './' }

    # Detect BOM so we preserve the original encoding
    $bytes = [System.IO.File]::ReadAllBytes($f.FullName)
    $hasBom = ($bytes.Length -ge 3 -and $bytes[0] -eq 0xEF -and $bytes[1] -eq 0xBB -and $bytes[2] -eq 0xBF)
    $enc = if ($hasBom) { $utf8WithBom } else { $utf8NoBom }

    $content = [System.IO.File]::ReadAllText($f.FullName, $enc)
    $orig = $content

    # 1) Pretty URLs that have no real file on GitHub Pages -> real .html files
    $content = $content -replace 'href="/contact"',   ('href="' + $prefix + 'contact.html"')
    $content = $content -replace 'href="/a-propos"',  ('href="' + $prefix + 'about.html"')

    # 2) Exact root href "/" (logo / "Accueil" / French menu item)
    $content = $content -replace '(href|src)="/"', ('${1}="' + $homePrefix + '"')

    # 3) Any remaining root-absolute href/src -> relative
    $content = $content -replace '(href|src)="/([^"]*)"', ('${1}="' + $prefix + '${2}"')

    if ($content -ne $orig) {
        [System.IO.File]::WriteAllText($f.FullName, $content, $enc)
        $changed++
        Write-Host ("fixed: {0} (depth {1})" -f $rel, $depth)
    }
}
Write-Host "TOTAL HTML FILES CHANGED: $changed"

# CSS files live in css/ (depth 1) -> url("/assets/...") becomes url("../assets/...")
$cssFixed = 0
Get-ChildItem -Path (Join-Path $root 'css') -Recurse -Filter *.css -File | ForEach-Object {
    $bytes = [System.IO.File]::ReadAllBytes($_.FullName)
    $hasBom = ($bytes.Length -ge 3 -and $bytes[0] -eq 0xEF -and $bytes[1] -eq 0xBB -and $bytes[2] -eq 0xBF)
    $enc = if ($hasBom) { $utf8WithBom } else { $utf8NoBom }
    $c = [System.IO.File]::ReadAllText($_.FullName, $enc)
    $n = $c -replace 'url\("/', 'url("../'
    if ($n -ne $c) {
        [System.IO.File]::WriteAllText($_.FullName, $n, $enc)
        $cssFixed++
        Write-Host ("css fixed: {0}" -f $_.Name)
    }
}
Write-Host "TOTAL CSS FILES CHANGED: $cssFixed"