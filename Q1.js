// Student Number: 225215605


const makes = ["VW", "BMW", "Benz", "Audi", "Ford", "Toyota", "lamborghini"];

// Each car has: name, type, make (must match one of the makes above), and images array.
// NOTE: Replace the src values with real image paths/URLs in your project.
const cars = [
  {
    name: "Beetle",
    type: "Cars",
    make: "VW",
    images: ["vw_Beetle.webp"]
  },
  {
    name: "B48",
    type: "Cars",
    make: "BMW",
    images: ["bmw_B48.webp"]
  },
  {
    name: "GLE",
    type: "Cars",
    make: "Benz",
    images: ["benz_GLE.webp"]
  },
  {
    name: "Q3",
    type: "Cars",
    make: "Audi",
    images: ["audi_Q3.webp"]
  },
  {
    name: "Escape",
    type: "Cars",
    make: "Ford",
    images: ["ford_Escape.webp"]
  },
  {
    name: "Highlander",
    type: "Cars",
    make: "Toyota",
    images: ["toyota_Highlander.webp"]
  },
  
  {
    name: "Urus",
    type: "Cars",
    make: "lamborghini",
    images: ["lamborghini_Urus.webp"]
  },
  {
    name: "CLE Coupe",
    type: "Cars",
    make: "Benz",
    images: ["benz_CLE_Coupe.webp"]
  }
];


let currentCar = null;
let correctCount = 0;
let totalCount = 0;

function getRandomCar() {
  const randomIndex = Math.floor(Math.random() * cars.length);
  return cars[randomIndex];
}


function displayCar(car) {
  
  document.getElementById("car-name").textContent = car.name;
  document.getElementById("car-type").textContent = car.type;

 
  const imgEl = document.getElementById("car-img");

  
  imgEl.src = car.images[0];


  imgEl.classList.remove("hidden");
}



function populateMakeList() {
  const selectEl = document.getElementById("make-list");

  makes.forEach(function(make, index) {
    const option = document.createElement("option");
    option.value = index;       
    option.textContent = make;
    selectEl.appendChild(option);
  });
}



window.onload = function() {
  
  populateMakeList();


  currentCar = getRandomCar();
  displayCar(currentCar);

  const guessBtn = document.getElementById("guess-btn");
  guessBtn.classList.remove("disabled");


  guessBtn.addEventListener("click", handleGuess);
};


function handleGuess() {
  const guessBtn = document.getElementById("guess-btn");

  guessBtn.classList.add("disabled");

  const selectEl = document.getElementById("make-list");
  const selectedIndex = selectEl.value;            
  const selectedMake = makes[selectedIndex];    


  if (selectedMake === currentCar.make) {
    correctCount++;
    document.getElementById("correct").textContent = correctCount;
  }


  totalCount++;
  document.getElementById("total").textContent = totalCount;


  currentCar = getRandomCar();
  displayCar(currentCar);


  guessBtn.classList.remove("disabled");
}
