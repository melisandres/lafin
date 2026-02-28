@extends('layouts.main')

@section('title', 'Gallery')

@section('navDescription')
    @include('partials.nav-description', ['page' => $page])
@endsection

@section('content')
    @include('partials.timeline.page')
    @include('partials.join-us')
@endsection

