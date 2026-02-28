<?php

namespace App\Http\Controllers;

use App\Services\ArchiveTimelineService;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

/**
 * Previously used for AJAX archive refresh; route is commented out.
 * Timeline now uses pre-rendered fragments and front-end router (residency/project/48 etc.).
 */
class ArchiveRefreshController extends Controller
{
    public function __construct(
        protected ArchiveTimelineService $timeline
    ) {}

    /**
     * Return HTML for c-image or c-text for the given archive index (AJAX).
     */
    public function refresh(Request $request): Response
    {
        $newIndex = $request->input('newIndex');
        $refresh = $request->input('refresh');

        if ($newIndex === null || $newIndex === '' || ! in_array($refresh, ['image', 'text'], true)) {
            return response('', 400);
        }

        $archive = $this->timeline->getArchiveByIndex((int) $newIndex);

        if ($archive === null) {
            return response('', 404);
        }

        $view = $refresh === 'image'
            ? 'partials.timeline.c-image'
            : 'partials.timeline.c-text';

        $html = view($view, ['onDisplay' => $archive])->render();

        return response($html, 200, [
            'Content-Type' => 'text/html; charset=UTF-8',
        ]);
    }
}
