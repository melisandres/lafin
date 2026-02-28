@extends('layouts.main')

@section('title', 'Memory Archives')

@section('navDescription')
    @include('partials.nav-description', ['page' => $page])
@endsection

@section('content')
<main class="memory-page">
    <div class="memory-page__viz" id="memory-viz" role="img" aria-label="Memory archives visualization">
        <div class="memory-page__intro memory-page__intro--overlay">
            <p class="memory-page__lead">Add a memory.</p>
        </div>
    </div>
</main>
@include('partials.join-us')

@push('scripts')
<script src="https://cdn.jsdelivr.net/npm/d3@7"></script>
@endpush
@endsection
