<!DOCTYPE html>
<html lang="en">
<head>
<title>Liberal Arts Fictional Institute of Narrative: GALLERY</title>
	<?php include 'includes/head.php'; ?>
</head>

<body>
<header> </header>
<!--- Navigation -->
<nav>
	<?php $page ='gallery'; include 'includes/nav.php'; ?>
	<div class="title-area">
		<span class="lafin">
			<strong>Liberal Arts Fictional Institute of Narrative</strong>
		</span>
		<div class="current-page-with-svg">
			<span class="current-page">
				CURRENT PAGE : GALLERY
			</span>
			<?php
				echo file_get_contents('img/icons/info.svg');
			?>
		</div>
	</div>
	<div class="description">An online gallery space with a buffalo as a curator.</div>
</nav>
<!--- End Navigation -->

<!--- Centre page -->
<section class="c-image" id="c-image">
	<?php $page ='gallery'; include 'includes/c-image.php'; ?>
</section>

<section class="c-text">
	<article class="explanation" id="c-text">
		<?php $page ='gallery'; include 'includes/c-text.php'; ?>
	</article>
</section>
<!--- End Centre page -->

<!--- Aside Left-->
<button class='open timeline-toggle'>
<?php echo file_get_contents('img/icons/timeline.svg'); ?>
</button>
<aside class="periods transparent invisible-on-small-screens">
	<?php include 'includes/aside-left.php'; ?>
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
	</div>
</section>
<!--- End Join us Section -->
<footer>
</footer>

</body>
</html>