let progress = document.getElementById("progress");
let song = document.getElementById("song");
let ctrIcon = document.getElementById("ctrIcon");

 
song.onloadedmetadata = function () {
    progress.max = song.duration;
    progress.value = song.currentTime;
};

 
function playPause() {
    if (song.paused) {
        song.play();
        ctrIcon.classList.remove("fa-play");
        ctrIcon.classList.add("fa-pause");
    } else {
        song.pause();
        ctrIcon.classList.remove("fa-pause");
        ctrIcon.classList.add("fa-play");
    }
}

 
song.ontimeupdate = function () {
    progress.value = song.currentTime;
};
 
progress.oninput = function () {
    song.currentTime = progress.value;
};
