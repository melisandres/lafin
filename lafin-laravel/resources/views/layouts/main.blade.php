<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>@yield('title', 'LAFIN') – Liberal Arts Fictional Institute of Narrative</title>
    @if (file_exists(public_path('build/manifest.json')) || file_exists(public_path('hot')))
        @vite(['resources/css/app.css', 'resources/js/app.js'])
    @endif
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Comfortaa:wght@300..700&family=Inconsolata:wght@200..900&family=Raleway+Dots&family=Raleway:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet">
    @stack('head')
</head>
@php
    $archivePages = ['fiction', 'history', 'board', 'residency', 'academics', 'presses', 'gallery', 'research'];
    $bodyClass = ($page ?? '') === 'memory' ? 'memory' : (in_array($page ?? '', $archivePages) ? 'archive' : '');
@endphp
<body data-timeline-page="{{ $page ?? '' }}"@if(!empty($bodyClass)) class="{{ $bodyClass }}"@endif>
    <header></header>

    <nav>
        @include('partials.nav')
        <div class="title-area">
            <span class="lafin">
                <strong>Liberal Arts Fictional Institute of Narrative</strong>
            </span>
            <div class="current-page-with-svg">
                <span class="current-page">
                    CURRENT PAGE : {{ strtoupper($page ?? 'home') }}
                </span>
                @php
                    $infoSvgPath = public_path('img/icons/info.svg');
                @endphp
                @if(file_exists($infoSvgPath))
                    {!! file_get_contents($infoSvgPath) !!}
                @endif
            </div>
        </div>
        @hasSection('navDescription')
            <div class="description invisible-on-small-screens">@yield('navDescription')</div>
        @endif
    </nav>

    @yield('content')

    <footer></footer>

    @stack('scripts')
</body>
</html>
