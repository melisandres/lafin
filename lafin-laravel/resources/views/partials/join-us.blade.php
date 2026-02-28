@php
    $page = $page ?? '';
@endphp
<section class="join-us">
    <div>join us</div>
</section>

<section id="greyed-out">
    <div class="big-square">
        <button type="button" class="closebtn" aria-label="Close">&times;</button>
        @switch($page)
            @case('residency')
                <p>
                    Over the years, a few Lafin board members have sought to expand their
                    private spaces, adapting them for visiting artists, hosting both short
                    and long term residencies.
                    Unfortunately, none of our residencies are available at this time.
                    Find out <a class="join-us-link" href="#">more</a> about
                    how to get involved, when and if a space opens up.
                </p>
                @break
            @case('academics')
                <p>
                    We are not currently admitting new students, or hiring new faculty.
                    We are, however, always on the lookout for driven and adventurous
                    collaborators.
                </p>
                <p>
                    We believe the journey is tricky. Innovation requires the same
                    kind of unshakable optimism that makes dangerous ideas seem good.
                    It plunges headlong into the unknown. It relishes in the steadfast
                    belief that ours will always be a world of unexplored continents.
                </p>
                <p>
                    At Lafin, the fictional study of narrative expands into every crevice
                    of knowledge, reimagining what it means to engage in study.
                    Find out <a class="join-us-link" href="#">more</a>.
                </p>
                @break
            @case('fiction')
                <p>
                    At Lafin, we see the world as a display of constructs, a collection
                    of quasi-impossibilities often held together by blind faith and twine.
                    But however each of us experiences reality, being fictional has its
                    advantages.
                </p>
                <p>
                    If it were possible to reshape the stuff this world is made of (and we
                    would argue that it is), there's an infinite array of solutions we'd
                    like to try. There's a world of worlds that we feel are more viable than
                    this one.
                    We challenge you to join us. Find out
                    <a class="join-us-link" href="#">more</a>.
                </p>
                @break
            @case('board')
                <p>
                    Become someone new. Forget about <i>you</i>, who you believe
                    yourself to be. Reality is a construct. Think for a moment about
                    who you could never be, but might like to try being, at times,
                    when the feeling strikes. Join us.
                    Find out <a class="join-us-link" href="#">more</a>.
                </p>
                @break
            @case('gallery')
                <p>
                    Our gallery, not as much of a space as a shifting notion of space.
                    Our exhibitions are rare, and hard-to-find. Our artists embrace this
                    inversion of location and object.
                </p>
                <p>
                    Find out <a class="join-us-link" href="#">more</a>.
                    Our archives are clamshells under tide-flooded sands. They are lockboxes
                    melted by wild-fires, and rusty manholes lost in alleyways. We
                    collaborate with fishermen, locksmiths, and sanitation workers. They help
                    us recover the memories that have seeped into the unlikeliest of places.
                    So can you.
                </p>
                @break
            @case('history')
                <p>
                    Over the decades, many artists, intellectuals,
                    pseudoscientists, and narrautonomists have collaborated
                    with Lafin to further the mission.
                </p>
                <p>
                    In putting together our history, moments stick to other
                    moments. A gluey substance transfers to everything our
                    archivists' touch, as they engage in the strange task of
                    pulling moments apart, and setting time-lines against
                    the natural flow of time, to dry them before their
                    pressing.
                </p>
                <p>
                    At Lafin history is pressing. It is the past and the
                    future all happening at once, discovery and invention
                    are one. Join us.
                    Find out <a class="join-us-link" href="#">more</a>.
                </p>
                @break
            @case('presses')
                <p>
                    We publish distortions&#8211;fictions self-aware enough to do their own
                    laundry. Somewhat lifelike, sometimes frail, experiments in being. We
                    publish work that doesn't work for a living. We publish those like us,
                    who only exist at certain times, in discrete situations, under a certain
                    quality of light.
                </p>
                <p>
                    Would your work fit? How real do you expect to be?
                    Find out <a class="join-us-link" href="#">more</a>.
                </p>
                @break
            @case('research')
                <p>
                    With Lafin's board members primarily coming from backgrounds in fine
                    arts, <i>research</i> at Lafin is a framework that embraces both science
                    and pseudo-science, introspection and observation, invention and
                    documentation.
                </p>
                <p>
                    Although our methodologies differ wildly from project to project, and
                    sometimes even within the same project, from one researcher to another&mdash;we
                    generally try to recognize the moments where fact and fiction can be
                    allies. We create an environment in which the strengths of each can come
                    to serve the broader goal of uncovering what could be.
                </p>
                <p>
                    Interested in joining us as a researcher or participant?
                    Find out <a class="join-us-link" href="#">more</a>.
                </p>
                @break
            @default
                <p>
                    Over the years, a few Lafin board members have sought to expand their
                    private spaces, adapting them for visiting artists, hosting both short
                    and long term residencies.
                    Unfortunately, none of our residencies are available at this time.
                    Find out <a class="join-us-link" href="#">more</a> about
                    how to get involved, when and if a space opens up.
                </p>
        @endswitch
    </div>
</section>
