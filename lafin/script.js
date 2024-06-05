//const infos = require('./info.json');

//let titles =[];
//var i;
//for (i = 0; i < infos.length; i++) {
//  titles.push(infos[i].title);
//} 

//console.log(titles);

//Does this go here? this makes Join-us resizable
//$(".join-us").resizable({
//   resizeWidth: false,
//   handles: 'n',
// });

/* ELEMENTS FOR MODALS */
/* join us */
const joinUs = document.querySelector(".join-us");
const closeButton = document.querySelector('.closebtn');

/* description in mobile */
const description = document.querySelector(".description");
const moreInfoNav = document.querySelector('.current-page-with-svg>svg');


/* timeline in mobile */
const timeline = document.querySelector(".aside-container");
const timelineWithBackground = document.querySelector("aside.periods");
const timelineToggle = document.querySelector('.timeline-toggle');
const toggleButton = document.querySelector('.timeline-toggle');



/* EVENT LISTENERS */
/* join us */
joinUs.addEventListener('click', openModal);
joinUs.addEventListener('touchend', openModal);
closeButton.addEventListener('click', closeModal);
closeButton.addEventListener('touchend', closeModal);

/* top description */
moreInfoNav.addEventListener('click', toggleNavInfo);
description.addEventListener('click', toggleNavInfo);

/* timeline */
timelineToggle.addEventListener('click', toggleTimeline);
timelineWithBackground.addEventListener('click', (event) => {
  if (event.target === timelineWithBackground) { 
    toggleTimeline();
  }
});

/* I didn't want to hard code this in, because I didn't want to go to 
each php/html document one by one. But I probably should eventually, since 
this is how they all need to be initialized every time */
document.addEventListener('DOMContentLoaded', () => {
  description.classList.add('invisible-on-small-screens')
});


/* toggle the visibility of the top description in the nav, in mobile */
function toggleNavInfo(){
  if (description.classList.contains('floating-nav-description')){
    description.classList.remove('floating-nav-description')
    setTimeout(() => {
      description.classList.add('invisible-on-small-screens')
    }, 500);
  }else{
    description.classList.remove('invisible-on-small-screens')
    setTimeout(() => {
      description.classList.add('floating-nav-description')
    }, 1);
  }
}

/* open and close the join us modal */
function openModal() {
  document.getElementById("greyed-out").style.height = "100vh";
}

function closeModal() {
  document.getElementById("greyed-out").style.height = "0vh";
}

/* open and close the timeline in mobile */
function toggleTimeline(){
  /* if the timeline is not visible (opening) */
  if( timelineWithBackground.classList.contains("invisible-on-small-screens")){
    timelineToggle.classList.remove("open");
    timelineToggle.classList.add("close");
    timelineWithBackground.classList.remove("invisible-on-small-screens");
    setTimeout(() => { 
      timelineWithBackground.classList.remove("transparent");
      timeline.classList.remove("off-to-the-right");
    }, 1)
    /* if the timeline is visible (closing) */
  }else{
    timelineToggle.classList.remove("close");
    timelineToggle.classList.add("open");
    timelineWithBackground.classList.add("transparent");
    timeline.classList.add("off-to-the-right");
    setTimeout(() => { 
      timelineWithBackground.classList.add("invisible-on-small-screens");
    }, 700)
  }
}















//the following doesn't work

//var m_pos;
//function resize(e){
//    var parent = resize_el.parentNode;
//    var dx = m_pos - e.y;
//    m_pos = e.y;
//    parent.style.height = (parseInt(getComputedStyle(parent, '').height) + dx) + "px";
//}
//
//var resize_el = document.getElementById("resizer");
//resize_el.addEventListener("mousedown", function(e){
//    m_pos = e.y;
//    document.addEventListener("mousemove", resize, false);
//}, false);
//document.addEventListener("mouseup", function(){
//    document.removeEventListener("mousemove", resize, false);
//}, false);


//a function that gets called on click (for project and period icons)
//this function... 

//instead of placing the click function in each
//individual links, as they populate the assides...
//I can have this bit of script pin itself to
//everything with the class "archive-button" 

//$(".archive-button").on('click', function(){
//  var myId = $(this).data().internalid;
//  window.alert(myId+" BABABABABABA!!!!!!");
//});




