const generateBtn = document.getElementById("generate-btn");
const copyBtn = document.getElementById("copy-btn");
let colors = [];

generateBtn.addEventListener("click", genertePalette);

function genertePalette() {
  colors = [];
  for (let i = 0; i < 5; i++) {
    colors.push(generteRandomColor());
  }
  displayColors(colors);
}

function generteRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

function displayColors(colors) {
  const colorBoxes = Array.from(
    document.querySelector(".color-palette-container").children,
  );

  colorBoxes.forEach((box, index) => {
    const colorDiv = box.querySelector(".color");
    const colorCodeSpan = box.querySelector(".code-span");
    colorCodeSpan.textContent = colors[index];
    colorDiv.style.backgroundColor = colors[index];
  });
}

document.addEventListener("click", function (e) {
  if (e.target.classList.contains("copy-btn")) {
    const parent = e.target.closest(".color-code");
    const colorCode = parent.querySelector(".code-span").innerText;

    navigator.clipboard.writeText(colorCode);
  }
});
