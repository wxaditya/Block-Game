const hoverImage = document.getElementById("hoverImage");

const imageMap = {
    deadpool: "images/20250711_154705.png",
    wolverine: "images/20250711_154700.png",
    captain: "images/20250711_154708.png",
    hulk: "images/20250711_154948.png"
};

document.querySelectorAll(".blocks > div").forEach(block => {
    block.addEventListener("mousemove", (e) => {
        const blockClass = block.classList[0];
        hoverImage.src = imageMap[blockClass];
        hoverImage.style.display = "block";
        hoverImage.style.left = e.pageX + 20 + "px";
        hoverImage.style.top = e.pageY + 20 + "px";
    });

    block.addEventListener("mouseleave", () => {
        hoverImage.style.display = "none";
    });
});

