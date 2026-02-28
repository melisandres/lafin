@switch($page ?? '')
    @case('residency')
        Various members of our board of directors have taken on the honour of hosting our residency program.
        @break
    @case('academics')
        At Lafin, early on, we had to tackle two important questions: <br><li>What's the value of a free education?</li><li>What are the limits of a fictional education?</li>These questions shape our Education Wing.
        @break
    @case('gallery')
        An online gallery space with a buffalo as a curator.
        @break
    @case('history')
        Our history extends past the projects we've crafted and the programs we've spearheaded. It drifts through our community, the ways we've connected, the people we've <a data-internalid="40" class="archive-button top-desc-link">become.</a>
        @break
    @case('presses')
        What does fiction bring to mind, if not a good book? What about a fictional book?
        @break
    @case('research')
        Is fiction a useful tool when it comes to rigorous scientific research? Many would say that it's the enemy of truth. We are of a different view.
        @break
    @case('fiction')
        Although we are, at most, almost entirely fictional, we operate under the premise that being fictional isn't much of an excuse for anything, other than (maybe) some flakiness when it comes to showing up at a party.
        @break
    @case('memory')
        We collect and restore our memories and yours. Fragments persist.
        @break
    @default
        {{-- board, home, or unknown: no description --}}
@endswitch
