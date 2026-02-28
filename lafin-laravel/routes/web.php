<?php

use App\Http\Controllers\ArchiveRefreshController;
use App\Http\Controllers\PageController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('index');
})->name('home');

$timelinePages = ['fiction', 'history', 'board', 'residency', 'academics', 'presses', 'gallery', 'research'];

foreach ($timelinePages as $page) {
    Route::get('/' . $page, fn () => app(PageController::class)->show($page))->name($page);
    // Deep links: same page, server renders that archive as initial so no flash
    Route::get('/' . $page . '/{type}/{id}', fn (string $type, string $id) => app(PageController::class)->show($page, $type, $id))
        ->where('type', 'project|period')
        ->where('id', '[0-9]+')
        ->name($page . '.archive');
}

Route::get('/memory', fn () => view('pages.memory', ['page' => 'memory']))->name('memory');

// Route::post('/archive-refresh', [ArchiveRefreshController::class, 'refresh'])->name('archive.refresh');
