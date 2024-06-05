<!DOCTYPE html>
<html lang="en">
<head>
<title>Liberal Arts Fictional Institute of Narrative: RESEARCH</title>
	<?php include 'includes/head.php'; ?>
</head>

<body>
<header> </header>
<!--- Navigation -->
<nav>
	<?php $page ='research'; include 'includes/nav.php'; ?>
	<div class="title-area">
		<span class="lafin">
			<strong>Liberal Arts Fictional Institute of Narrative</strong>
		</span>
		<div class="current-page-with-svg">
			<span class="current-page">
				CURRENT PAGE : RESEARCH
			</span>
			<?php
				echo file_get_contents('img/icons/info.svg');
			?>
		</div>
	</div>
	<div class="description">Is fiction a useful tool when it comes to rigorous scientific research? Many would say that it's the enemy of truth. We are of a different view.</div>
</nav>
<!--- End Navigation -->

<!--- Centre page -->
<section class="c-image" id="c-image">
	<?php /* $page ='research'; */ include 'includes/c-image.php'; ?>
</section>

<section class="c-text">
	<article class="explanation" id="c-text">
		<?php /* $page ='research'; */ include 'includes/c-text.php'; ?>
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
		Find out <a class="join-us-link" href="javascript:;">more</a>.
	</p>
	</div>
</section>
<!--- End Join us Section -->
<footer>
</footer>

</body>
</html>