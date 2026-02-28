<?php

namespace App\Services;

class ArchiveTimelineService
{
    protected ?array $data = null;

    /** Per-page cache for the current request (avoids recomputing) */
    protected array $displayStateCache = [];

    /**
     * Load and decode the JSON data. Uses in-memory cache for the request.
     */
    protected function getData(): array
    {
        if ($this->data !== null) {
            return $this->data;
        }

        $path = storage_path('app/data/info.json');
        $raw = is_file($path) ? file_get_contents($path) : null;
        $decoded = $raw ? json_decode($raw, true) : null;

        $this->data = is_array($decoded) ? $decoded : [];

        return $this->data;
    }

    /**
     * Filter archives by page and type (legacy fillArchive).
     */
    protected function fillArchive(array $data, string $page, string $type): array
    {
        $archive = [];
        foreach ($data as $value) {
            if (($value['page'] ?? '') === $page && ($value['type'] ?? '') === $type) {
                $archive[] = $value;
            }
        }
        return $archive;
    }

    /**
     * Sort archives by startDate ascending (legacy sortFunction).
     */
    protected function sortByStartDate(array $items): array
    {
        usort($items, function ($a, $b) {
            return strtotime($a['startDate'] ?? '') - strtotime($b['startDate'] ?? '');
        });
        return $items;
    }

    /**
     * Items whose date range contains the given date (legacy findCurrent).
     */
    protected function findCurrent(array $items, string $date): array
    {
        $archive = [];
        foreach ($items as $value) {
            $start = $value['startDate'] ?? '';
            $end = $value['endDate'] ?? '';
            if ($date >= $start && $date <= $end) {
                $archive[] = $value;
            }
        }
        return $archive;
    }

    /**
     * Choose which archive to display: first current project, else first current period, else default for page (legacy chooseDisplay).
     * Returns [archive => array|null, defaulted => bool].
     */
    protected function chooseDisplay(array $currentProjects, array $currentPeriods, array $allData, string $page): array
    {
        if (count($currentProjects) > 0) {
            return ['archive' => $currentProjects[0], 'defaulted' => false];
        }
        if (count($currentPeriods) > 0) {
            return ['archive' => $currentPeriods[0], 'defaulted' => false];
        }
        foreach ($allData as $value) {
            if (($value['type'] ?? '') === 'default' && ($value['page'] ?? '') === $page) {
                return ['archive' => $value, 'defaulted' => true];
            }
        }
        return ['archive' => null, 'defaulted' => true];
    }

    /**
     * All archives for the page (projects + periods), sorted by startDate.
     * Mirrors legacy $allArchives.
     */
    public function getPageArchives(string $page): array
    {
        $data = $this->getData();
        $periods = $this->fillArchive($data, $page, 'period');
        $projects = $this->fillArchive($data, $page, 'project');
        $periods = $this->sortByStartDate($periods);
        $projects = $this->sortByStartDate($projects);

        $combined = array_merge($periods, $projects);

        return $this->sortByStartDate($combined);
    }

    /**
     * Projects only for the page, sorted by startDate.
     */
    public function getPageProjects(string $page): array
    {
        $data = $this->getData();
        $projects = $this->fillArchive($data, $page, 'project');

        return $this->sortByStartDate($projects);
    }

    /**
     * Periods only for the page, sorted by startDate.
     */
    public function getPagePeriods(string $page): array
    {
        $data = $this->getData();
        $periods = $this->fillArchive($data, $page, 'period');

        return $this->sortByStartDate($periods);
    }

    /**
     * Cached display state for the page (onDisplay + defaulted).
     */
    protected function getDisplayState(string $page): array
    {
        if (isset($this->displayStateCache[$page])) {
            return $this->displayStateCache[$page];
        }

        $pageArchives = $this->getPageArchives($page);
        $projects = array_values(array_filter($pageArchives, fn ($a) => ($a['type'] ?? '') === 'project'));
        $periods = array_values(array_filter($pageArchives, fn ($a) => ($a['type'] ?? '') === 'period'));

        $currentDate = now()->format('Y-m-d');
        $currentProjects = $this->findCurrent($projects, $currentDate);
        $currentPeriods = $this->findCurrent($periods, $currentDate);

        $state = $this->chooseDisplay($currentProjects, $currentPeriods, $this->getData(), $page);
        $this->displayStateCache[$page] = $state;

        return $state;
    }

    /**
     * The archive to show initially for this page (current project, else current period, else default).
     * Returns the single archive array, or null if none found.
     */
    public function getOnDisplay(string $page): ?array
    {
        $state = $this->getDisplayState($page);

        return $state['archive'];
    }

    /**
     * Whether the item on display was chosen as the default (no current project/period).
     * Used for nav p-active and “defaulted” behaviour.
     */
    public function getDefaulted(string $page): bool
    {
        $state = $this->getDisplayState($page);

        return $state['defaulted'];
    }

    /**
     * Find one archive by its index (for AJAX refresh). Returns null if not found.
     */
    public function getArchiveByIndex(int $index): ?array
    {
        $data = $this->getData();
        foreach ($data as $value) {
            if (isset($value['index']) && (int) $value['index'] === $index) {
                return $value;
            }
        }

        return null;
    }

    /**
     * Build display-ready timeline rows for the view (date formatting, section flags, title truncation).
     * Returns an array of row arrays; the view only loops and outputs.
     *
     * @param  array<int, array<string, mixed>>  $archive  All archives for the page (e.g. from getPageArchives).
     * @param  int|null  $onDisplayIndex  Index of the archive currently on display (for p-active).
     * @return array<int, array<string, mixed>>
     */
    public function getTimelineRows(array $archive, ?int $onDisplayIndex): array
    {
        $rows = [];
        $lastPrintedYear = null;
        $inPeriod = false;
        $lastPeriodEnd = null;
        $lastType = null;
        $i = 0;
        $count = count($archive);

        foreach ($archive as $item) {
            $startDate = $item['startDate'] ?? '';
            $endDate = $item['endDate'] ?? '';
            $type = $item['type'] ?? 'project';

            $startYear = (int) (preg_match('/^\d+/', $startDate, $m) ? $m[0] : 0);
            $endYear = (int) (preg_match('/^\d+/', $endDate, $m) ? $m[0] : 0);

            $startMonth = $startDate ? (\Carbon\Carbon::parse($startDate)->format('M')) : '';
            $endMonth = $endDate ? (\Carbon\Carbon::parse($endDate)->format('M')) : '';
            $startDay = $startDate ? (\Carbon\Carbon::parse($startDate)->format('d')) : '';
            $endDay = $endDate ? (\Carbon\Carbon::parse($endDate)->format('d')) : '';

            $closePeriodAndOpenOut = $startDate >= $lastPeriodEnd && $inPeriod;
            $firstAndProject = $i === 0 && $type === 'project';
            $spaceAfterPeriod = $lastType === 'period' && $inPeriod;
            $printYear = $startYear !== $lastPrintedYear && $type === 'project';
            $openPeriod = $type === 'period';

            if ($closePeriodAndOpenOut) {
                $inPeriod = false;
            }
            if ($firstAndProject) {
                $inPeriod = false;
            }
            if ($printYear) {
                $lastPrintedYear = $startYear;
            }
            if ($openPeriod) {
                $inPeriod = true;
                $lastPeriodEnd = $endDate;
            }

            $itemIndex = isset($item['index']) ? (int) $item['index'] : null;
            $activeState = ($itemIndex !== null && $itemIndex === $onDisplayIndex) ? 'p-active' : '';

            $when = $this->formatWhen($startYear, $endYear, $startMonth, $endMonth, $startDay, $endDay, $type);
            $title = $this->truncateTitle($item['title'] ?? '', $type);

            $lastTypeForEnd = $lastType;
            $lastType = $type;
            $isLast = $i === $count - 1;
            $closeSectionAtEnd = $isLast && $inPeriod;

            $rows[] = [
                'item' => $item,
                'type' => $type,
                'index' => $itemIndex,
                'startYear' => $startYear,
                'title' => $title,
                'when' => $when,
                'activeState' => $activeState,
                'closePeriodAndOpenOut' => $closePeriodAndOpenOut,
                'lastTypeForEnd' => $lastTypeForEnd,
                'firstAndProject' => $firstAndProject,
                'spaceAfterPeriod' => $spaceAfterPeriod,
                'printYear' => $printYear,
                'openPeriod' => $openPeriod,
                'openPeriodClosePrevious' => $openPeriod && $i !== 0,
                'isLast' => $isLast,
                'closeSectionAtEnd' => $closeSectionAtEnd,
            ];

            $i++;
        }

        return $rows;
    }

    protected function formatWhen(
        int $startYear,
        int $endYear,
        string $startMonth,
        string $endMonth,
        string $startDay,
        string $endDay,
        string $type
    ): string {
        if ($startYear !== $endYear) {
            return $startYear . '/' . $endYear;
        }
        if ($startYear == $endYear && $startMonth !== $endMonth) {
            return $type === 'project'
                ? $startMonth . ' ' . $startDay . '/' . $endMonth . ' ' . $endDay
                : $startYear . ' ' . $startMonth . '/' . $endMonth;
        }
        if ($startMonth === $endMonth) {
            if ($type === 'period') {
                return $startYear . ' ' . $startMonth;
            }

            return $startDay !== $endDay ? $startMonth . ' ' . $startDay . '/' . $endDay : $startMonth . ' ' . $startDay;
        }

        return '';
    }

    protected function truncateTitle(string $title, string $type): string
    {
        if ($type !== 'project' || strlen($title) <= 15) {
            return $title;
        }
        $offset = 12 - strlen($title);
        $pos = $offset < 0 ? strrpos($title, ' ', $offset) : 0;

        return ($pos !== false ? substr($title, 0, $pos) : substr($title, 0, 12)) . '...';
    }
}
