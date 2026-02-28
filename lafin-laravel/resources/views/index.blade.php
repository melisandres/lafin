<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>LAFIN</title>
    @if (file_exists(public_path('build/manifest.json')) || file_exists(public_path('hot')))
        @vite(['resources/css/app.css', 'resources/js/app.js'])
    @endif
</head>
<body class="sitemap-page">
    <div class="lafin-sitemap">
        @include('svg.lafin_sitemap')
        <div class="lafin-sitemap-grid" aria-hidden="true">
            <div class="lafin-sitemap-grid__cell"></div>
            <div class="lafin-sitemap-grid__cell"></div>
            <div class="lafin-sitemap-grid__cell"></div>
            <div class="lafin-sitemap-grid__cell">
                <div class="info-box">
                    <div class="info-box-title-wrap">
                        <div class="info-box-title"></div>
                    </div>
                    <div class="info-box-content" data-cell="info-box"></div>
                </div>
            </div>
        </div>
    </div>
</body>
</html>
