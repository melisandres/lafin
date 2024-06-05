<!DOCTYPE html>
<html lang="en">
<head>
<title>Liberal Arts Fictional Institute of Narrative: ACADEMICS</title>
	<?php include 'includes/head.php'; ?>
</head>

<body>
<header> </header>
<!--- Navigation -->
<nav>
	<?php $page ='academics'; include 'includes/nav.php'; ?>
	<div class="title-area">
		<span class="lafin">
			<strong>Liberal Arts Fictional Institute of Narrative</strong>
		</span>
		<div class="current-page-with-svg">
			<span class="current-page">
				CURRENT PAGE : ACADEMICS
			</span>
			<?php
				echo file_get_contents('img/icons/info.svg');
			?>
		</div>
	</div>
	<div class="description">At Lafin, early on, we had to tackle two important questions: <br><li>What's the value of a free education?</li><li>What are the limits of a fictional education?</li>These questions shape our Education Wing.</div>
</nav>
<!--- End Navigation -->

<!--- Centre page -->

<!--- Centre image -->
<section class="c-image" id="c-image">
	<?php /* $page ='academics'; */ include 'includes/c-image.php'; ?>
</section>
<!--- End Centre image -->

<!--- Centre text -->
<section class="c-text">
	<article class="explanation" id="c-text">
		<?php /* $page ='academics'; */ include 'includes/c-text.php'; ?>
	</article>
</section>
<!--- End Centre text -->

<!--- Aside Left-->
<button class='open timeline-toggle'>
<?php echo file_get_contents('img/icons/timeline.svg'); ?>
</button>
<aside class="periods transparent invisible-on-small-screens">
	<?php include 'includes/aside-left.php'; ?>
</aside>

<!--- End Aside Left-->

<!--- End Centre page -->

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
	</div>
</section>
<!--- End Join us Section -->
<footer>
</footer>

</body>
</html>