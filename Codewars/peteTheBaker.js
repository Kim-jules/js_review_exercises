function cakes(recipe, available) {
  let recipe_ing = Object.keys(recipe);
  let ingredients = Object.keys(available);
    let n_ing = [];
  let cakes;
  
  if(ingredients.length < recipe_ing.length) {
    cakes = 0;
  } else if (recipe_ing.length === 0) {
      cakes = 0;
  }  else if (ingredients.length === 0) {
      cakes = 0;
  } else {
    for (let x = 0; x < recipe_ing.length; x++) {
        if (Object.hasOwn(available, recipe_ing[x])) {
            let ingredient_calc = Math.floor(available[recipe_ing[x]] / recipe[recipe_ing[x]]);
            n_ing.push(ingredient_calc);
        } else {
            cakes = 0;
      }
    }
      cakes = n_ing.length > 0 ? n_ing.reduce((min, current) => Math.min(min, current)) : 0;
  
  }
  
  return cakes
}

let recipe = {};
let available = {flour: 1200, sugar: 1200, eggs: 5, milk: 200};
console.log(cakes(recipe, available), 2);