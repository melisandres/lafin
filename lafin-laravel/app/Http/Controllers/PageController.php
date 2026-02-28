<?php

namespace App\Http\Controllers;

use App\Services\ArchiveTimelineService;
use Illuminate\View\View;

class PageController extends Controller
{
    public function __construct(
        protected ArchiveTimelineService $timeline
    ) {}

    /**
     * Show a timeline page (residency, academics, …).
     * When type and id are present (e.g. /residency/project/36), that archive is used as the initial
     * onDisplay so the server-rendered HTML matches the URL and the front end doesn’t flash.
     */
    public function show(string $page, ?string $type = null, ?string $id = null): View
    {
        $allArchives = $this->timeline->getPageArchives($page);
        $onDisplay = null;
        $onDisplayIndex = null;

        if ($id !== null && $id !== '') {
            $archive = $this->timeline->getArchiveByIndex((int) $id);
            if ($archive !== null && ($archive['page'] ?? '') === $page) {
                $onDisplay = $archive;
                $onDisplayIndex = (int) $id;
            }
        }

        if ($onDisplay === null) {
            $onDisplay = $this->timeline->getOnDisplay($page);
            $onDisplayIndex = isset($onDisplay['index']) ? (int) $onDisplay['index'] : null;
        }

        $archiveFragments = [];
        foreach ($allArchives as $archive) {
            $index = $archive['index'] ?? null;
            if ($index === null) {
                continue;
            }
            $archiveFragments[$index] = [
                'image' => view('partials.timeline.c-image', ['onDisplay' => $archive])->render(),
                'text' => view('partials.timeline.c-text', ['onDisplay' => $archive])->render(),
            ];
        }

        $timelineRows = $this->timeline->getTimelineRows($allArchives, $onDisplayIndex);

        return view('pages.' . $page, [
            'page' => $page,
            'allArchives' => $allArchives,
            'onDisplay' => $onDisplay,
            'defaulted' => $this->timeline->getDefaulted($page),
            'archiveFragments' => $archiveFragments,
            'timelineRows' => $timelineRows,
        ]);
    }
}
