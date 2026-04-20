

// Home work 01

let input = document.getElementById('guessName');
let btn = document.getElementById('btn');
let result = document.getElementById('result');
let display = document.getElementById('displayName');

let names = ["Imran", "Shihab", "Nibir", "David", "Prince"];

// Pick a random name to display

let randomName = names[Math.floor(Math.random() * names.length)];
display.textContent = randomName;

btn.onclick = function () {

  let guess = input.value.trim().toLowerCase();
  let correct = randomName.toLowerCase();

  if (guess === correct) {
    result.textContent = "Your guess is Right!";
  } else {
    result.textContent = "Your guess is Wrong!";
  }
};



// Home Work 02

let image = document.getElementById('bulb');


function turnOn() {
  

  if (image.src != "Images/light-on.png") {
  
    image.src = "Images/light-on.png";
    
  }
  }
  
function turnOff() {

  if (image.src !="Images/light-on.png") {
    image.src = "Images/bulb-off.png";
  }
  
}
  



