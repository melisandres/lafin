<script>
//this deals with the extra bits of info that 
//are "collapsible" in the center text... or 
//I suppose in other areas too...

//since I need to call this as a function, every
//time I populate the center-text box... I need to 
//define it here, as a function. and then call it
//from the php file function displayText() in c-text.php

//what this does is:
// -it gets all the elements with class "collapsible" (buttons)
// -it places an event listener on each
// -the event listener, listens for click. 
// -when a click occurs, the script cycles through "collapsibles"
// -for each, it determines if that button is currently active.
// -if the button is active and just clicked, it exits the function
// -otherwise, is deactivates the button and slides it's content out.
// -NOW, it can look at itself, the button clicked
// -set that button to active, and slide it's content onscreen

function SetUpArchiveText() {
        let coll = document.querySelectorAll(".collapsible");

        // Initialize the first section as active
        let firstContent = coll[0].nextElementSibling;
        coll[0].classList.add("archive-info-active");

        for (let i = 0; i < coll.length; i++) {
            if(i !== 0 ){
                //set all but the first .content to invisible. 
                coll[i].nextElementSibling.classList.add("invisible");
            }

            coll[i].addEventListener("click", function() {
                // have a variable for the element leaving the screen
                let lastActive = document.querySelector(".archive-info-active")

                //if this last active element isn't the same as the one clicked
                if (lastActive != this){
                        //make it no longer active
                        lastActive.classList.remove("archive-info-active");

                        //and then adding a class that has a transition on it
                        lastActive.nextElementSibling.classList.add("content-exiting");
                        setTimeout(() => {
                                //take off the class "exiting" after it has exited
                                //this is because it exits to the left, but needs to wait
                                //at the right, and invisibly
                                lastActive.nextElementSibling.classList.remove("content-exiting");
                                lastActive.nextElementSibling.classList.add("invisible");
                        }, 700); // Duration of the CSS transition
                }
                // add active class for the clicked element
                this.nextElementSibling.classList.remove("invisible");

                //make it exit by first scrolling down
                let cText = document.querySelector(".c-text");
                cText.scrollTo({ top: 0, behavior: 'smooth' });

                //this timer was necessary, otherwise the new text didn't transition onto the screen 
                setTimeout(() => {
                        this.classList.add("archive-info-active");
                }, 1); // just a microsecond, to make sure the text is visible AND THEN transitions
            });
        }
}




/* function SetUpArchiveText(){
        var coll = document.getElementsByClassName("collapsible");
        var i;
        //add script here that loads, and makes active, the ABOUT section (or the FIRST section)
        var firstContent = coll[0].nextElementSibling;
        coll[0].classList.toggle("archive-info-active");
        firstContent.style.left = "0px";


        for (i = 0; i < coll.length; i++) {
                coll[i].addEventListener("click", function() {
                        for(i = 0; i < coll.length; i++){
                                if ($(coll[i]).hasClass("archive-info-active")){
                                        var lastContent = coll[i];
                                        if (lastContent === this){
                                                return;
                                        }
                                        else{
                                                lastContent.classList.toggle("archive-info-active");
                                                $(lastContent.nextElementSibling).animate({left: '-100%'}, 450, "swing");
                                        }
                                }
                        }
                        this.classList.toggle("archive-info-active");
                        var newContent = this.nextElementSibling;
                        newContent.style.left = "100%";
                        $(newContent).animate({left: '0px'}, 700);
                });
        }
}  */
</script>

<?php 
/* displayText is called from different places, and therefor, the infos are not always at the same relative address. */
function displayText($onD){
        echo "<div class='title-and-text'>";
        echo "<div class='title-and-lead'>";
                echo "<h1>".$onD['title']."</h1>";
                echo "<h3>".$onD['lead']."</h3>";
        echo "</div>";
        if (file_exists('../infos/'.$onD['infos'].'.php')) {
                include '../infos/'.$onD['infos'].'.php';
                echo '<script>SetUpArchiveText();</script>';
        };
        if (file_exists('infos/'.$onD['infos'].'.php')){
                include 'infos/'.$onD['infos'].'.php';
                echo '<script>SetUpArchiveText();</script>';
        }; 
        echo"</div>";
}

displayText($onDisplay);
?>