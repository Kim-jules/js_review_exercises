let eatsPlants = false;
let eatsAnimals = false;

let category = (eatsPlants || eatsAnimals) ? ((eatsPlants && eatsAnimals) ? "omnivore" : (eatsPlants ? "herbivore" : "carnivore")) : "undefined";
console.log(category);