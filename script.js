// Selecting Elements
const heading = document.getElementById("heading");
const desc = document.querySelector("#description");
const btnText = document.querySelector("#changeText");
const btnColor = document.querySelector("#changeColor");
const customBtn = document.getElementById("customColor");
const colorInput = document.getElementById("colorInput");

// changing heading and description text on button click
btnText.addEventListener("click", () => {
  heading.innerText = "Heading Change Using DOM Method!";
  desc.innerText = "The text changed using DOM manipulation.";
});

// changing background color to beige on button click
btnColor.addEventListener("click", () => {
  document.body.style.backgroundColor = "beige";
});

// changing background color to user input color on button click
customBtn.addEventListener("click", () => {
  const color = colorInput.value.trim();

  if (color) {
    document.body.style.backgroundColor = color;
    desc.innerText = `Background color changed to ${color}`;
  } else {
    alert("Please enter a valid color name or hex code.");
  }
});
