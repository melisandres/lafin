@extends('layouts.main')

@section('title', 'Academics')

@section('navDescription')
    @include('partials.nav-description', ['page' => $page])
@endsection

@section('content')
    @include('partials.timeline.page')
    @include('partials.join-us')
@endsection
