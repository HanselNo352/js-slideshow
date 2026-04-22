// Noah Hansel
// 4/22/26
// JS Image Gallery

const images = ["coffee-shop.jpg", "jean-jacket.jpg", "fashion-girl.jpg"];
const captions = ["Coffee at Starbucks", "Jean Jacket Girl", "Fashionable"];
let currentIndex = 0;
let slideInterval;
let isPlaying = false;

function updateGallery(index) {
    currentIndex = index;
    document.getElementById("gallery-img").src = images[index];
    document.getElementById("gallery-caption").textContent = captions[index];
}

function runSlideshow() {
    let nextIdx = (currentIndex + 1) % images.length;
    updateGallery(nextIdx);
}

function startTimer() {
    isPlaying = true;
    document.getElementById("pause-btn").textContent = "Pause";
    slideInterval = setInterval(runSlideshow, 2000);
}

function stopTimer() {
    isPlaying = false;
    document.getElementById("pause-btn").textContent = "Play";
    clearInterval(slideInterval);
}

function toggleSlideshow() {
    if (isPlaying) {
        stopTimer();
    } else {
        startTimer();
    } // End of else statement
} // End of toggleSlideshow function

function nextImage() {
    stopTimer();
    runSlideshow();
}

function prevImage() {
    stopTimer();
    let prevIdx = (currentIndex - 1 + images.length) % images.length;
    updateGallery(prevIdx);
}

document.getElementById("pause-btn").addEventListener("click", toggleSlideshow);
document.getElementById("next-btn").addEventListener("click", nextImage);
document.getElementById("prev-btn").addEventListener("click", prevImage);

window.addEventListener("load", startTimer);














