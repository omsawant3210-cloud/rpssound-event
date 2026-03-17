function showTime() {
	document.getElementById('currentTime').innerHTML = new Date().toUTCString();
}
showTime();
setInterval(function () {
	showTime();
}, 1000);const wave = document.querySelector(".soundwave")

let size = 50

setInterval(()=>{

size = Math.random()*100 + 40

wave.style.width = size + "px"
wave.style.height = "5px"

},200)