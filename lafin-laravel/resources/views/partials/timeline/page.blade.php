{{-- Main content for timeline pages: c-image, c-text, timeline aside, and archive-fragments script. --}}
<section class="c-image" id="c-image">
    @include('partials.timeline.c-image', ['onDisplay' => $onDisplay])
</section>

<section class="c-text">
    <article class="explanation" id="c-text">
        @include('partials.timeline.c-text', ['onDisplay' => $onDisplay])
    </article>
</section>

<button class="open timeline-toggle" aria-label="Toggle timeline">
    @include('svg.timeline-icon')
</button>
<aside class="periods transparent invisible-on-small-screens">
    @include('partials.timeline.aside', ['allArchives' => $allArchives, 'onDisplay' => $onDisplay, 'timelineRows' => $timelineRows])
</aside>

@push('scripts')
<script type="application/json" id="archive-fragments-data">
@json($archiveFragments ?? [])
</script>
@endpush
