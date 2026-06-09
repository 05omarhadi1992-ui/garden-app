// Get user input
let season = prompt("Enter season (summer/winter):");
let plantType = prompt("Enter plant type (flower/vegetable):");

// Function for season advice
function getSeasonAdvice(season) {
  if (season === "summer") {
    return "Water your plants regularly and provide some shade.\n";
  } else if (season === "winter") {
    return "Protect your plants from frost with covers.\n";
  } else {
    return "No advice for this season.\n";
  }
}

// Function for plant advice
function getPlantAdvice(plantType) {
  if (plantType === "flower") {
    return "Use fertiliser to encourage blooms.";
  } else if (plantType === "vegetable") {
    return "Keep an eye out for pests!";
  } else {
    return "No advice for this type of plant.";
  }
}

// Generate advice
let advice = getSeasonAdvice(season) + getPlantAdvice(plantType);

// Output result
console.log(advice);
