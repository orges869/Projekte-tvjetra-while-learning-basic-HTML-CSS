let playB = document.getElementById("playB");
let showB = document.getElementById("on-action");
playB.addEventListener("click", function(){
    playB.style.display = "none";
    showB.style.display = "initial";
});
showB.addEventListener("click", function(){
    showB.style.display = "none";
    playB.style.display = "initial";
});