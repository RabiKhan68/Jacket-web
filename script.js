const jacket = document.getElementById("jacket");
const leftBg = document.querySelector(".blurred-background.left");
const rightBg = document.querySelector(".blurred-background.right");

// Map color names to hex and images
const colors = {
    green: { hex: "#2ecc71", img: "images/jacket-green.png" },
    red: { hex: "#e74c3c", img: "images/jacket-red.png" },
    blue: { hex: "#3498db", img: "images/jacket-blue.png" },
    orange: { hex: "#e67e22", img: "images/jacket-orange.png" },
    purple: { hex: "#9b59b6", img: "images/jacket-purple.png" },
    black: { hex: "#111111", img: "images/jacket-black.png" },
    white: { hex: "#ffffff", img: "images/jacket-white.png" }
};

// Change main jacket + background color
function changeColor(color) {
    jacket.src = colors[color].img;
    setTheme(colors[color].hex);
}

// Apply theme color
function setTheme(color) {
    document.body.style.backgroundColor = color;
    if (isLight(color)) {
        document.body.classList.add("light-bg");
    } else {
        document.body.classList.remove("light-bg");
    }
}

// Check brightness
function isLight(color) {
    const hex = color.replace("#", "");
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 155;
}

// Array of jacket images for cycling blurred background
const jacketImages = [
    "images/jacket-green.png",
    "images/jacket-red.png",
    "images/jacket-blue.png",
    "images/jacket-orange.png",
    "images/jacket-purple.png",
    "images/jacket-black.png",
    "images/jacket-white.png"
];

let bgIndex = 0;

// Function to cycle blurred background images
function cycleBackgrounds() {
    leftBg.style.backgroundImage = `url('${jacketImages[bgIndex]}')`;
    rightBg.style.backgroundImage = `url('${jacketImages[(bgIndex + 1) % jacketImages.length]}')`;
    bgIndex = (bgIndex + 1) % jacketImages.length;
}

// Start cycling every 2 seconds
setInterval(cycleBackgrounds, 2000);
cycleBackgrounds(); // initialize
