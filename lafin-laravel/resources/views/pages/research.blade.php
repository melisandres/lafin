@extends('layouts.main')

@section('title', 'Research')

@section('navDescription')
    @include('partials.nav-description', ['page' => $page])
@endsection

@section('content')
    @include('partials.timeline.page')
@endsection

