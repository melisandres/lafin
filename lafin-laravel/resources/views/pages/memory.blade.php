@extends('layouts.main')

@section('title', 'Memory Archives')

@section('navDescription')
    @include('partials.nav-description', ['page' => $page])
@endsection

@section('content')
<main class="memory-page">
    <div class="memory-page__viz" id="memory-viz" role="img" aria-label="Memory archives visualization">
        <div class="add-memory-panel" id="add-memory-panel">
            <button type="button" class="add-memory-panel__trigger" aria-expanded="false" aria-controls="add-memory-panel-content">add memory</button>
            <div class="add-memory-panel__panel" id="add-memory-panel-content" role="region" aria-label="Add memory panel" hidden>
                <button type="button" class="add-memory-panel__close" aria-label="Close panel">×</button>
                <div class="add-memory-panel__body"></div>
            </div>
        </div>
        <div class="view-memory-panel" id="view-memory-panel">
            <button type="button" class="view-memory-panel__trigger" aria-expanded="false" aria-controls="view-memory-panel-content">select memory</button>
            <div class="view-memory-panel__panel" id="view-memory-panel-content" role="region" aria-label="Memories panel" hidden>
                <button type="button" class="view-memory-panel__close" aria-label="Close panel">×</button>
                <div class="view-memory-panel__body">
                    <div class="view-memory-panel__cards" aria-live="polite"></div>
                </div>
            </div>
        </div>
    </div>
</main>
@include('partials.join-us')

@push('scripts')
<script src="https://cdn.jsdelivr.net/npm/d3@7"></script>
@endpush
@endsection
