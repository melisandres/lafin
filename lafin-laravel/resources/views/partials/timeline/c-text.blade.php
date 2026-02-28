@if(!empty($onDisplay))
<div class="title-and-text">
    <div class="title-and-lead">
        <h1>{{ $onDisplay['title'] ?? '' }}</h1>
        <h3>{{ $onDisplay['lead'] ?? '' }}</h3>
    </div>
    @if(!empty($onDisplay['infos']))
        @includeFirst(['infos.' . $onDisplay['infos'], 'infos._missing'])
    @endif
</div>
@endif
