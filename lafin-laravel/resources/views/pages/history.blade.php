@extends('layouts.main')

@section('title', 'History')

@section('navDescription')
    @include('partials.nav-description', ['page' => $page])
@endsection

@section('content')
    @include('partials.timeline.page')
@endsection

