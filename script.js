const drumPads = document.querySelectorAll(".drum-pad");
const sound = document.querySelectorAll(".clip");
const btnOnOff = document.getElementById("select-inner");
const btnTitle = document.getElementById("on-off")
const btnContainer = document.getElementById("select");
const displayPads = document.getElementById("display");
const volumeControl = document.querySelector(".volume-bar");
const volumeDisplay = document.querySelector(".volume-display");


$(document).ready(function() {
$(btnContainer).addClass("side-on");
$(btnOnOff).addClass("color-on");
$(btnTitle).addClass("color-text-on");
$(displayPads).parent("#display-pad").addClass("color-on").removeClass("change-color");

});


$(document).ready(function() {

$(btnOnOff).on("click", () => {

$(btnContainer).toggleClass("change-side");
$(btnOnOff).toggleClass("change-color");
$(btnTitle).toggleClass("change-color-text");

  if(btnContainer.classList.contains("change-side")) {
    $(btnTitle).text("Off");
    $(btnOnOff).removeClass("animate__animated animate__slideInLeft").addClass("animate__animated animate__slideInRight");
    $(displayPads).text("");
    $(displayPads).parent("#display-pad").removeClass("color-on").addClass("change-color");
    $(volumeDisplay).text("Volume");
    $(drumPads).addClass("btn-normal");
    volumeControl.disabled = true;

  } else {    
    $(btnTitle).text("Turned On");
    $(btnOnOff).removeClass("animate__animated animate__slideInRight").addClass("animate__animated animate__slideInLeft");
    $(displayPads).parent("#display-pad").addClass("color-on").removeClass("change-color");
    $(drumPads).removeClass("btn-normal");
    volumeControl.disabled = false;
  }

 });
});

$(document).ready(function() {

$(volumeControl).on("input", () => {

  const vol = parseFloat(volumeControl.value / 100);
 $(volumeDisplay).text(`Volume ${volumeControl.value}%`)
 sound.forEach((clip) => {
  clip.volume = vol;
})

});

});

$(document).ready(function() {

$(document).on("keydown", (e) => {
   sound.forEach((clip) => {

     if(clip.id === e.key.toUpperCase()) { 
       $(clip).parent(drumPads).click();
    }
  });
});
});

  drumPads.forEach((pad, padIndex) => {
     
       $(pad).on("click", () => {
  
        sound.forEach((clip, soundIndex) => {
         if(padIndex === soundIndex) {
          clip.playBackRate = 1;
          clip.play();
          $(displayPads).text(`${pad.id}`);
    
          $(pad).addClass("click");

          setInterval(() => {
            $(pad).removeClass("click")
          },200)
            if(volumeControl.disabled === true) {
           clip.muted = true;
           $(displayPads).text("");
        }else {
          clip.muted = false;
        }  
         }
       });
      });  
       
    });