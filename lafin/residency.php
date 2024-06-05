<!DOCTYPE html>
<html lang="en">
<head>
<title>Liberal Arts Fictional Institute of Narrative: RESIDENCY</title>
	<?php include 'includes/head.php'; ?>
</head>

<body>
<header> </header>
<!--- Navigation -->
<nav>
	<?php $page ='residency'; include 'includes/nav.php'; ?>
		<div class="title-area">
			<span class="lafin">
				<strong>Liberal Arts Fictional Institute of Narrative</strong>
			</span>
			<div class="current-page-with-svg">
				<span class="current-page">
					CURRENT PAGE : RESIDENCY
				</span>
				<?php
					echo file_get_contents('img/icons/info.svg');
				?>
			</div>
		</div>
	<div class="description">Various members of our board of directors have taken on the honour of hosting our residency program.</div>
</nav>
<!--- End Navigation -->

<!--- Centre page -->
<section class="c-image" id="c-image">
	<?php $page ='residency'; include 'includes/c-image.php' ?>
</section>

<section class="c-text">
	<article class="explanation" id="c-text">
		<?php $page ='residency'; include 'includes/c-text.php'; ?>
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
		Over the years, a few Lafin board members have sought to expand their 
		private spaces, adapting them for visiting artists, hosting both short
		and long term residencies.
		
		Unfortunately, none of our residencies are available at this time. 
		Find out <a class="join-us-link" href="#">more</a> about 
		how to get involved, when and if a space opens up.
	</p>
	</div>
</section>
<!--- End Join us Section -->
<footer>
	
</footer>

</body>
</html>