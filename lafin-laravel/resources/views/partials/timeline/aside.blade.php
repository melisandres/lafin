@php
    $timelineRows = $timelineRows ?? [];
@endphp
<div class="aside-container off-to-the-right">
    <div class="timeline-intro">
        <button type="button" class="timeline close timeline-toggle" aria-label="Close timeline">
            @include('svg.close-icon')
        </button>
        <label>our eras</label>
        <label>our projects</label>
    </div>

    @foreach($timelineRows as $row)
        @if($row['closePeriodAndOpenOut'])
            @if($row['lastTypeForEnd'] === 'period')
                <div class="time-line empty-period"></div>
            @endif
            </section>
            <section class="out-of-period">
            @if($row['type'] === 'project')
                <div class="time-line"></div>
            @endif
        @endif

        @if($row['firstAndProject'])
            <section class="out-of-period">
        @endif

        @if($row['spaceAfterPeriod'] && !$row['closePeriodAndOpenOut'])
            <div class="time-line"></div>
        @endif

        @if($row['printYear'])
            <div class="timeline-year">{{ $row['startYear'] }}</div>
            <div class="time-line"></div>
        @endif

        @if($row['openPeriod'])
            @if($row['openPeriodClosePrevious'])
                </section>
            @endif
            <section class="period-line">
        @endif

        <div class="{{ $row['type'] }}-info-btn-container">
            <li data-internalid="{{ $row['index'] ?? '' }}" class="{{ $row['type'] }} archive-button {{ $row['activeState'] }}"></li>
            <li class="info">
                <div class="title">{{ $row['title'] }}</div>
                <div class="date">{{ $row['when'] }}</div>
            </li>
        </div>

        @if(!$row['isLast'] && $row['type'] === 'project')
            <div class="time-line"></div>
        @endif

        @if($row['closeSectionAtEnd'])
            <div class="time-line empty-period"></div>
            </section>
        @endif
    @endforeach
</div>
