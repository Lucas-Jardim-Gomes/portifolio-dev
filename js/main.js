const preloader = document.querySelector("#preloader");
const backgroundVideo = document.querySelector("#video-background");
const backgroundImage = new Image();

backgroundImage.src = "img/rochasdomar.png";

const pageReady = new Promise((resolve) => {
    if (document.readyState === "complete") {
        resolve();
        return;
    }

    window.addEventListener("load", resolve, { once: true });
});

const imageReady = new Promise((resolve) => {
    if (backgroundImage.complete) {
        resolve();
        return;
    }

    backgroundImage.addEventListener("load", resolve, { once: true });
    backgroundImage.addEventListener("error", resolve, { once: true });
});

const videoReady = new Promise((resolve) => {
    if (backgroundVideo.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        resolve();
        return;
    }

    backgroundVideo.addEventListener("loadeddata", resolve, { once: true });
    backgroundVideo.addEventListener("error", resolve, { once: true });
});

let timeoutId;
const maxWait = new Promise((resolve) => {
    timeoutId = window.setTimeout(resolve, 8000);
});

Promise.race([Promise.all([pageReady, imageReady, videoReady]), maxWait]).then(() => {
    window.clearTimeout(timeoutId);
    preloader.classList.add("preloader-hidden");
    preloader.setAttribute("aria-hidden", "true");
});