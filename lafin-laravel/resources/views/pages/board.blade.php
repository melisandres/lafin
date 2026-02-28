@extends('layouts.main')

@section('title', 'Board')

@section('navDescription')
    @include('partials.nav-description', ['page' => $page])
@endsection

@section('content')
    @include('partials.timeline.page')
@endsection

