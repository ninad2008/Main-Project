var tl = gsap.timeline()
tl.to("#i1", {
    x: 500,
    duration: 3,
    delay: 2,
    repeat: -1,
    yoyo: true
})
var tl = gsap.timeline()
tl.to("#i2", {
    x: 500,
    duration: 3,
    delay: 2,
    repeat: -1,
    yoyo: true
})
var tl = gsap.timeline()
tl.to("#i3", {
    x: 500,
    duration: 3,
    delay: 2,
    repeat: -1,
    yoyo: true
})
var tl = gsap.timeline()
tl.to("#i4", {
    x: 500,
    duration: 3,
    delay: 2,
    repeat: -1,
    yoyo: true
})
var tl = gsap.timeline()
tl.to("#i5", {
    x: 500,
    duration: 3,
    delay: 2,
    repeat: -1,
    yoyo: true
})


const initSlider = () => {
    const imageList = document.querySelector(".slider-wrapper .image-list");
    const slideButtons = document.querySelectorAll(".slider-wrapper .slide-button");
    slideButtons.forEach(button => {
        button.addEventListener("click", () => {
            const direction = button.id === "prev-slide" ? -1 : 1;
            const scrollAmount = imageList.clientWidth * direction;
            imageList.scrollBy({ left: scrollAmount, behavior: "smooth" });
        });
    });
}
window.addEventListener("load", initSlider);