@php
    $page = $page ?? 'home';
@endphp
<ul class="nav-menu">
    <li class="logo"><a class="{{ $page === 'home' ? 'active' : '' }}" href="{{ route('home') }}"><strong>LAFIN</strong></a></li>
    <li class="nav-buttons-cell">
        <div class="lafinButtons">
            <ul class="dropdown fiction">
                <li><a class="dropbtn fiction {{ $page === 'fiction' ? 'active' : '' }}" href="{{ route('fiction') }}">fiction</a></li>
                <li>
                    <ul class="dropdown-content">
                        <li class="secret">let's not and say we did...</li>
                    </ul>
                </li>
            </ul>
            <ul class="dropdown we">
                <li><a class="we dropbtn {{ in_array($page, ['history', 'board']) ? 'active' : '' }}" href="#default">we</a></li>
                <ul class="dropdown-content">
                    <li class="who"><a class="{{ $page === 'history' ? 'active' : '' }}" href="{{ route('history') }}">our history</a></li>
                    <li class="who"><a class="{{ $page === 'board' ? 'active' : '' }}" href="{{ route('board') }}">our board</a></li>
                </ul>
            </ul>
            <ul class="dropdown">
                <li><a class="do dropbtn {{ in_array($page, ['residency', 'academics', 'presses', 'gallery', 'research', 'memory']) ? 'active' : '' }}" href="#default">do</a></li>
                <li>
                    <ul class="dropdown-content">
                        <li><a class="{{ $page === 'residency' ? 'active' : '' }}" href="{{ route('residency') }}">residency</a></li>
                        <li><a class="{{ $page === 'academics' ? 'active' : '' }}" href="{{ route('academics') }}">academics</a></li>
                        <li><a class="{{ $page === 'presses' ? 'active' : '' }}" href="{{ route('presses') }}">presses</a></li>
                        <li><a class="{{ $page === 'gallery' ? 'active' : '' }}" href="{{ route('gallery') }}">gallery</a></li>
                        <li><a class="{{ $page === 'research' ? 'active' : '' }}" href="{{ route('research') }}">research</a></li>
                        <li><a class="{{ $page === 'memory' ? 'active' : '' }}" href="{{ route('memory') }}">memories</a></li>
                    </ul>
                </li>
            </ul>
        </div>
    </li>
    <li class="menu-items">
        <div class="fiction-hover">fiction</div>
        <div class="we-hover">we</div>
        <div class="do-hover">do</div>
    </li>
</ul>
