function hoverIn () {
	 document.getElementById('heroLine').src = "images/heroLineOrange.png";
}

function hoverOut () {
	 document.getElementById('heroLine').src = "images/heroLine.png";
}

const images = [
    { id: "grImg", text: "Gratitude", x: -100, y: -50 },
    { id: "gImg", text: "Goals", x: -100, y: -30 },
    { id: "vImg", text: "Visualization", x: 70, y: -170 },
    { id: "plImg", text: "Planning", x: 70, y: 100 },
    { id: "dImg", text: "Development", x: -100, y: 100 }
];

const hoverText = document.getElementById("hoverText");

images.forEach(item => {

    const img = document.getElementById(item.id);

    img.addEventListener("mouseenter", function () {

        const rect = img.getBoundingClientRect();

        img.style.zIndex = "5";
        img.style.transform = "scale(1.08)";

        hoverText.textContent = item.text;

        hoverText.style.left =
            (rect.left + rect.width / 2 + item.x) + "px";

        hoverText.style.top =
            (rect.top + rect.height / 2 + item.y) + "px";

        hoverText.style.display = "block";

    });

    img.addEventListener("mouseleave", function () {

        img.style.zIndex = "";
        img.style.transform = "scale(1)";

        hoverText.style.display = "none";

    });

});