<!DOCTYPE html>
<html lang="en">
<head>
<title>Liberal Arts Fictional Institute of Narrative: OUR BOARD</title>
	<?php include 'includes/head.php'; ?>
</head>

<body>
<header> </header>
<!--- Navigation -->
<nav>
	<?php $page ='board'; include 'includes/nav.php'; ?>
	<div class="title-area">
		<span class="lafin">
			<strong>Liberal Arts Fictional Institute of Narrative</strong>
		</span>
		<div class="current-page-with-svg">
			<span class="current-page">
				CURRENT PAGE : OUR BOARD
			</span>
			<?php
				echo file_get_contents('img/icons/info.svg');
			?>
		</div>
	</div>
	<div class="description">
		Our Board of Directors is tight knit and loosely woven. 
		A quick overview of our current board structure can be found
		<a data-internalid="14" class="archive-button top-desc-link p-active">here</a>.
	</div>
</nav>
<!--- End Navigation -->

<!--- Centre page -->
<section class="c-image" id="c-image">
	<?php $page ='board'; include 'includes/c-image.php'; ?>
</section>

<section class="c-text">
	<article class="explanation" id="c-text">
		<?php $page ='board'; include 'includes/c-text.php'; ?>
	</article>
</section>
<!--- End Centre page -->

<!--- Aside Left-->
<button class='open timeline-toggle'>
<?php echo file_get_contents('img/icons/timeline.svg'); ?>
</button>
<aside class="periods transparent invisible-on-small-screens">
	<div class="aside-container off-to-the-right">
		<h3 class="time-line-sub">Board of Directors:</h3>
		<ul>
		<li class="time-line-sub"><a data-internalid="28" class="archive-button bod">Vaughn Knee</a></li>
		<li class="time-line-sub"><a data-internalid="29" class="archive-button bod">Frank Mayfield</a></li>
		<li class="time-line-sub"><a data-internalid="30" class="archive-button bod">Mélisandre Schofield</a></li>
		<li class="time-line-sub"><a data-internalid="31" class="archive-button bod">Stacey Ruggenbaum</a></li>
		<li class="time-line-sub"><a data-internalid="32" class="archive-button bod">Melancholy Starfield</a></li>
		<li class="time-line-sub"><a data-internalid="33" class="archive-button bod">C.A. Swintak</a></li>
		</ul>
	<div>
	<!-- not ideal. aside-left.php builds the timeline dynamically, and also fetches the content when there's a click. so the part that builds the time-line needs to be hidden, while the code still needs to be called from here -->
	<div class="invisible">
		<?php include 'includes/aside-left.php'; ?>
	</div>
</aside>

<!--- End Aside Left-->

<!--- Join us Section -->
<section class="join-us">
	<div>join us</div>
</section>

<section id="greyed-out">
	<div class="big-square">
	<button class="closebtn">
		&times;
</button>
	<p>
		Become someone new. Forget about <i>you</i>, who you believe 
		yourself to be. Reality is a construct. Think for a moment about 
		who you could never be, but might like to try being, at times,
		when the feeling strikes. Join us. 
		Find out <a class="join-us-link" href="#">more</a>.
	</p>
	</div>
</section>
<!--- End Join us Section -->
<footer>
</footer>

</body>
</html>