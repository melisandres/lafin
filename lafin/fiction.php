<!DOCTYPE html>
<html lang="en">
<head>
<title>Liberal Arts Fictional Institute of Narrative: FICTION</title>
	<?php include 'includes/head.php'; ?>
</head>

<body>
<header> </header>
<!--- Navigation -->
<nav>
	<?php $page ='fiction'; include 'includes/nav.php'; ?>
	<div class="title-area">
		<span class="lafin">
			<strong>Liberal Arts Fictional Institute of Narrative</strong>
		</span>
		<div class="current-page-with-svg">
			<span class="current-page">
				CURRENT PAGE : FICTION
			</span>
			<?php
				echo file_get_contents('img/icons/info.svg');
			?>
		</div>	
	</div>
<!-- technically "invisible-on-small-screens" is being added dynamically to class description in js... but it's not working on this page, so I've hard-coded it-->
	<div class="description  invisible-on-small-screens">Although we are, at most, almost entirely fictional, we operate under the premise that being fictional isn't much of an excuse for anything, other than (maybe) some flakiness when it comes to showing up at a party.</div>
</nav>
<!--- End Navigation -->

<!--- Centre page -->
<section class="c-image" id="c-image">
	<?php $page ='fiction'; include 'includes/c-image.php'; ?>
</section>

<section class="c-text">
	<article class="explanation" id="c-text">
		<?php $page ='fiction'; include 'includes/c-text.php'; ?>
	</article>
</section>

<!--- Aside Left-->
<aside class="left">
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
	</div>
</section>
<!--- End Join us Section -->
<footer>
</footer>

</body>
</html>