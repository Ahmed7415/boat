let stars     = document.getElementById('stars');
let moon      = document.getElementById('moon');
let mountains3= document.getElementById('mountains3');
let mountains4= document.getElementById('mountains4');
let river     = document.getElementById('river');
let boat6     = document.getElementById('boat');
let nouvil    = document.querySelector('.nouvil');

window.onscroll = function(){
    let value = scrollY;
    stars.style.left = value + 'px';
    moon.style.top = value * 4 + 'px';
    mountains3.style.top = value * 2 + 'px';
    mountains4.style.top = value * 1.5 + 'px';
    river.style.top = value + 'px';
    boat6.style.top = value + 'px';
    boat6.style.left = value * 3 + 'px';

    // Responsive font size for .nouvil
    let vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
    let maxFont = vw < 600 ? vw * 0.08 : vw < 900 ? vw * 0.07 : 100;
    let fontSize = Math.min(value, maxFont);
    nouvil.style.fontSize = fontSize + 'px';

    // Hide/show .nouvil smoothly after a certain scroll, responsive to screen
    let hideAfter = vw < 600 ? 300 : vw < 900 ? 400 : 600;
    if (scrollY >= hideAfter) {
        nouvil.style.opacity = 0;
        nouvil.style.pointerEvents = 'none';
    } else {
        nouvil.style.opacity = 1;
        nouvil.style.pointerEvents = 'auto';
    }

    // Fix position after certain scroll
    if (scrollY >= 100) {
        nouvil.style.position = 'fixed';
    } else {
        nouvil.style.position = 'absolute';
    }

    // Change background gradient at a certain scroll
    if (scrollY >= 177) {
        document.querySelector('.main').style.background = 'linear-gradient(#376281, #10001f)';
    } else {
        document.querySelector('.main').style.background = 'linear-gradient(#200016, #10001f)';
    }
}
