alert("JS working");
const images = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

let currentIndex = 0;

images.forEach((img, index) => {
    img.addEventListener("click", () => {
        lightbox.style.display = "flex";
        lightboxImg.src = img.src;
        currentIndex = index;
    });
});

document.getElementById("close").onclick = () => {
    lightbox.style.display = "none";
};

document.getElementById("next").onclick = () => {
    currentIndex = (currentIndex + 1) % images.length;
    lightboxImg.src = images[currentIndex].src;
};

document.getElementById("prev").onclick = () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    lightboxImg.src = images[currentIndex].src;
}; 
function filterImages(category) {
    images.forEach(img => {
        const imgCategory = img.dataset.category?.toLowerCase();

        if (category === "all" || imgCategory === category) {
            img.style.display = "block";
        } else {
            img.style.display = "none";
        }
    });
}
const buttons = document.querySelectorAll(".filters button");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        buttons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
    });
});
img.style.opacity = "0";
setTimeout(() => {
    img.style.display = "none";
}, 300);
let visibleCount = 0;

images.forEach(img => {
    if (category === "all" || img.dataset.category === category) {
        img.style.display = "block";
        visibleCount++;
    } else {
        img.style.display = "none";
    }
});

document.getElementById("no-images").style.display =
    visibleCount === 0 ? "block" : "none";
    document.querySelectorAll(".filters button")