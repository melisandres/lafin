<!DOCTYPE html>
<html lang="en">
<head>
<title>Liberal Arts Fictional Institute of Narrative: HOME</title>
	<?php include 'includes/head.php'; ?>
</head>

<body>
<header> </header>
<!--- Navigation -->
<nav>
	<?php $page ='home'; include 'includes/nav.php'; ?>
	<div class="title-area">
		<span class="lafin">
			<strong>Liberal Arts Fictional Institute of Narrative</strong>
		</span>
		<div class="current-page-with-svg">
			<span class="current-page">
				CURRENT PAGE : HOME
			</span>
			<?php
				echo file_get_contents('img/icons/info.svg');
			?>
		</div>
	</div>
	<div class="description invisible-on-small-screens">
		Lafin is a loosely knit collective of artists and intellectuals investigating narrative, anti-narrative, and narrautonomy. <br><i>*narrautonomy: an autonomous term that redefines itself through singular narrative musings.</i>
	</div>
</nav>
<!--- End Navigation -->

<!--- Centre page -->
<section class="c-image">	
	<?php $page ='home'; include 'includes/c-image.php'; ?>
</section>

<section class="c-text">
	<article class="explanation">
		<?php $page ='home'; include 'includes/c-text.php'; ?>
	</article>
</section>
<!--- End Centre page -->

<!--- Aside Left-->
<aside class="periods invisible-on-small-screens">
	<?php /* include 'includes/aside-left.php'; */ ?>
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
		There are a number of ways to become involved. 
	</p>
	<p>
		At Lafin, we are curious.
	</p>
	<p>
		We believe truths are generally humble, 
		speaking to the small and the specific. However,
		we also embrace bold claims, larger than life, 
		made of whole cloth, worlds softened with silk,
		feathers, dry leaves&mdash;spikes, and spider 
		jaws of every size.
	</p>
	<p>	
		We support archival excavations of long forgotten Lafin 
		projects, memories lost in the weeds, events slipped into 
		the unconscious. We welcome fellow artists, researchers, and 
		thinkers to join us in rebuilding Lafin's past and future.
	</p>
	<p>
		To join us, administration@lafin.org
	</p>
</section>
<!--- End Join us Section -->
<footer>
</footer>

</body>
</html>