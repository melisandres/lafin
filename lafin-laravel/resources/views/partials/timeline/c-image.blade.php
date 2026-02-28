@if(!empty($onDisplay))
<figure class="center-image">
    <div class="cell">
        @php
            $fallback = asset('svg/missing_archive_black_bg.svg');
            $raw = $onDisplay['image1'] ?? '';
            if ($raw === '' || strtolower($raw) === 'missing') {
                $src = $fallback;
                $useFallbackClass = true;
            } else {
                $src = (str_starts_with($raw, 'http') || str_starts_with($raw, '//')) ? $raw : asset($raw);
                $useFallbackClass = false;
            }
        @endphp
        <img src="{{ $src }}" alt="{{ $onDisplay['alt1'] ?? '' }}" title="{{ $onDisplay['alt1'] ?? '' }}"
             @if($useFallbackClass) class="archive-image-fallback" @endif
             data-fallback="{{ $fallback }}"
             onerror="this.onerror=null; this.src=this.dataset.fallback || '{{ $fallback }}'; this.classList.add('archive-image-fallback');">
    </div>
    <figcaption>{{ $onDisplay['caption1'] ?? '' }}</figcaption>
</figure>
@endif
