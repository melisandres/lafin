{{-- Inline the Lafin sitemap SVG from public/svg so it can be styled and made interactive. --}}
@php
    $path = public_path('svg/lafin_sitemap.svg');
@endphp
@if (File::exists($path))
    {!! File::get($path) !!}
@endif
