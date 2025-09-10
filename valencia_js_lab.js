//Activity 1
let name = "Maria";   
let age = 21;         

function greetUser(name, age) {
  return `Hello, I am ${name} and I am ${age} years old.`;
}

console.log("%c" + greetUser(name, age), "font-style: italic; font-weight: bold;");


//Activity 2 and 3
function getRandomColor() {
    let letters = "0123456789ABCDEF";
    let color = "#";
    for (let i=0; i<6; i++) {
        color += letters[Math.floor(Math.random()*16)];
    }
    return color;
}

document.getElementById("colorBtn").addEventListener("click", () => {
  let randomColor = getRandomColor();

  document.body.style.backgroundColor = randomColor;

  console.log("%c New background color → " + randomColor, "color:" + randomColor + "; font-weight: bold;");
  console.log("%c Background updated successfully!", "color: green; font-style: italic;");

  document.getElementById("colorCode").textContent = "Current Color: " + randomColor;
});
