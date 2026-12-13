const recipes = [
  {
    title: "Thai Green Curry",
    subtitle: "Vibrant and aromatic curry with vegetables and coconut milk",
    image: "./images/curry.jpeg",
    level: "Intermediate",
    cuisine: "Asian",
    prepTime: "15 min",
    cookTime: "25 min",
    servings: "4 people",
    longTime:false,
    ingredients: [
      "2 tablespoons green curry paste",
      "400ml coconut milk",
      "300g chicken breast, sliced",
      "1 red bell pepper, sliced",
      "100g green beans",
      "1 eggplant, cubed",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Fresh Thai basil leaves"
    ],
    instructions: [
      "Heat a large pot or wok over medium heat. Add curry paste and cook for 1 minute until fragrant.",
      "Add half the coconut milk and stir to combine with the curry paste.",
      "Add sliced chicken and cook until no longer pink, about 5 minutes.",
      "Add remaining coconut milk, vegetables, fish sauce, and palm sugar.",
      "Simmer for 15-20 minutes until vegetables are tender and sauce has thickened.",
      "Stir in fresh Thai basil leaves. Serve hot with jasmine rice."
    ],
    nutrition: {
      calories: "420 kcal",
      protein: "26g",
      carbs: "22g",
      fat: "26g",
      fiber: "5g",
      sodium: "890mg"
    },
    tips: [
      "Adjust spice level by using more or less curry paste",
      "Add vegetables in stages based on cooking time needed",
      "Fresh Thai basil is essential for authentic flavor",
      "Use full-fat coconut milk for richest, creamiest sauce"
    ]
  },
  {
    title: "Chicken Tikka Masala",
    subtitle: "Rich and creamy indian curry with tender chicken pieces",
    image: "./images/masala.jpeg",
    level: "Intermediate",
    cuisine: "Asian",
    prepTime: "20 min",
    cookTime: "30 min",
    servings: "4 people",
    longTime:false,
    ingredients: [
      "500g boneless chicken thighs, cubed",
      "1/2 cup plain yogurt",
      "1 tablespoon garam masala",
      "1 cup tomato puree",
      "1/2 cup heavy cream",
      "1 onion, finely chopped",
      "3 cloves garlic, minced",
      "Fresh cilantro for garnish"
    ],
    instructions: [
      "Marinate chicken cubes with yogurt, garam masala, and salt for at least 20 minutes.",
      "Sear marinated chicken in a hot pan until browned, then set aside.",
      "Saute chopped onion and garlic until soft, then add tomato puree and spices.",
      "Stir in heavy cream and return chicken to simmer for 10 minutes until thick.",
      "Garnish with fresh cilantro and serve with naan or basmati rice."
    ],
    nutrition: {
      calories: "480 kcal",
      protein: "34g",
      carbs: "18g",
      fat: "29g",
      fiber: "4g",
      sodium: "760mg"
    },
    tips: [
      "Marinating the chicken longer gives deeper flavor and tenderness",
      "Simmer the sauce gently after adding cream so it stays smooth",
      "Char the chicken slightly over high heat for smoky tikka notes"
    ]
  },
  {
    title: "Caesar Salad",
    subtitle: "Classic salad with crispy romaine and creamy dressing",
    image: "./images/caesar.jpeg",
    level: "Easy",
    cuisine: "Mediterranean",
    prepTime: "15 min",
    cookTime: "0 min",
    servings: "2 people",
    ingredients: [
      "1 large romaine lettuce",
      "1/2 cup Caesar dressing",
      "1/2 cup parmesan cheese, shaved",
      "1 cup croutons",
      "2 anchovy fillets (optional)",
      "Lemon wedges",
      "Black pepper"
    ],
    instructions: [
      "Wash and dry romaine lettuce thoroughly. Tear into bite-sized pieces.",
      "Place lettuce in a large salad bowl.",
      "Add Caesar dressing and toss until evenly coated.",
      "Add croutons and half the parmesan cheese. Toss gently.",
      "Top with remaining parmesan shavings and anchovies if using.",
      "Serve immediately with lemon wedges and fresh black pepper."
    ],
    nutrition: {
      calories: "320 kcal",
      protein: "12g",
      carbs: "18g",
      fat: "22g",
      fiber: "3g",
      sodium: "680mg"
    },
    tips: [
      "Use cold, crisp lettuce for best texture",
      "Make homemade croutons for better flavor",
      "Add grilled chicken for a complete meal",
      "Don't dress salad until ready to serve"
    ]
  },
  {
    title: "Pad Thai",
    subtitle: "Popular Thai stir-fried noodles with shrimp and peanuts",
    image: "./images/padthai.jpeg",
    level: "Intermediate",
    cuisine: "Asian",
    prepTime: "20 min",
    cookTime: "15 min",
    servings: "2 people",
    longTime:false,
    ingredients: [
      "200g rice noodles",
      "200g shrimp, peeled",
      "2 eggs",
      "3 tablespoons tamarind paste",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Bean sprouts",
      "Crushed peanuts",
      "Lime wedges and cilantro"
    ],
    instructions: [
      "Soak rice noodles in warm water for 30 minutes. Drain and set aside.",
      "Mix tamarind paste, fish sauce, and palm sugar to make the sauce.",
      "Heat wok over high heat. Scramble eggs and set aside.",
      "Cook shrimp until pink. Add noodles and sauce, toss for 2-3 minutes.",
      "Add scrambled eggs and bean sprouts. Toss everything together.",
      "Serve topped with crushed peanuts, lime wedges, and cilantro."
    ],
    nutrition: {
      calories: "540 kcal",
      protein: "32g",
      carbs: "62g",
      fat: "16g",
      fiber: "4g",
      sodium: "1120mg"
    },
    tips: [
      "Don't oversoak noodles or they'll be mushy",
      "Cook on high heat for authentic wok flavor",
      "Balance sweet, sour, and salty flavors",
      "Prepare all ingredients before starting to cook"
    ]
  },
  {
    title: "Mediterranean Quinoa Bowl",
    subtitle: "Healthy bowl with quinoa, vegetables, and tahini dressing",
    image: "./images/bowl.jpeg",
    level: "Easy",
    cuisine: "Mediterranean",
    prepTime: "20 min",
    cookTime: "35 min",
    servings: "2 people",
    longTime:true,
    ingredients: [
      "1 cup quinoa",
      "Cherry tomatoes, halved",
      "Cucumber, diced",
      "Red onion, sliced",
      "Kalamata olives",
      "Feta cheese, crumbled",
      "Fresh parsley",
      "Tahini dressing"
    ],
    instructions: [
      "Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.",
      "While quinoa cooks, prepare all vegetables and set aside.",
      "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
      "Fluff cooked quinoa with a fork and let cool slightly.",
      "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives.",
      "Sprinkle with feta cheese and fresh parsley. Drizzle with tahini dressing."
    ],
    nutrition: {
      calories: "480 kcal",
      protein: "18g",
      carbs: "58g",
      fat: "20g",
      fiber: "10g",
      sodium: "540mg"
    },
    tips: [
      "Rinse quinoa well to remove bitter coating",
      "Let quinoa cool before adding fresh ingredients",
      "Make extra tahini dressing - it keeps well in the fridge",
      "Add grilled chicken or chickpeas for extra protein"
    ]
  }
];

let currentIndex = 0;

function showRecipe() {
  const recipe = recipes[currentIndex];

  document.getElementById("recipe-img").src = recipe.image;
  document.getElementById("recipe-title").textContent = recipe.title;
  document.getElementById("recipe-subtitle").textContent = recipe.subtitle;
  document.getElementById("recipe-level").textContent = recipe.level;
  document.getElementById("recipe-cuisine").textContent = recipe.cuisine;

  document.getElementById("prep-time").textContent = recipe.prepTime;
  document.getElementById("cook-time").textContent = recipe.cookTime;
  document.getElementById("servings").textContent = recipe.servings;

 


  const ingredientsList = document.getElementById("ingredients-list");
  ingredientsList.innerHTML = "";
  for (let i = 0; i < recipe.ingredients.length; i++) {
    ingredientsList.innerHTML +=
      '<div class="d-flex align-items-center gap-2 my-2">' +
        '<span class="step-badge me-1 d-inline-flex align-items-center justify-content-center flex-shrink-0 rounded-circle">' + (i + 1) + "</span>" +
        '<p class="m-0 p-0">' + recipe.ingredients[i] + "</p>" +
      "</div>";
  }
   
  if (recipe.ingredients.length > 6) {
    ingredientsList.style.maxHeight = "320px";
    ingredientsList.style.overflowY = "auto";
  } else {
    ingredientsList.style.maxHeight = "";
    ingredientsList.style.overflowY = "";
  }

  const instructionsList = document.getElementById("instructions-list");
  instructionsList.classList.add("d-flex", "flex-column", "gap-4");
  instructionsList.innerHTML = "";
  for (let i = 0; i < recipe.instructions.length; i++) {
    instructionsList.innerHTML +=
      '<div class="d-flex align-items-center">' +
        '<span class="d-flex me-3 py-2 px-3 rounded-4 fit-content">' + (i + 1) + "</span>" +
        '<p class="p-0 m-0">' + recipe.instructions[i] + "</p>" +
      "</div>";
  }

 
  document.getElementById("nut-calories").textContent = recipe.nutrition.calories;
  document.getElementById("nut-protein").textContent = recipe.nutrition.protein;
  document.getElementById("nut-carbs").textContent = recipe.nutrition.carbs;
  document.getElementById("nut-fat").textContent = recipe.nutrition.fat;
  document.getElementById("nut-fiber").textContent = recipe.nutrition.fiber;
  document.getElementById("nut-sodium").textContent = recipe.nutrition.sodium;


  const tipsList = document.getElementById("tips-list");
  tipsList.innerHTML = "";
  for (let i = 0; i < recipe.tips.length; i++) {
    tipsList.innerHTML +=
      '<div class="w-100 align-items-center text-start rounded-3 tips-div py-4 px-3 d-flex mb-3">' +
        '<i class="fa-solid fa-circle-check coloring-brown me-2"></i>' +
        '<p class="m-0 p-0">' + recipe.tips[i] + "</p>" +
      "</div>";
  }
  
  const timeWarning = document.getElementById("time-warning");

  if (recipe.longTime === true) {
    timeWarning.className = "rounded-3 warning d-flex py-3 px-2 w-100 light-red mb-3";
  } else {
    timeWarning.className = "rounded-3 warning d-flex py-3 px-2 w-100 light-red mb-3 d-none";
  }
}

showRecipe();

function nextRecipe() {
  currentIndex = currentIndex + 1;

  if (currentIndex >= recipes.length) {
    currentIndex = 0;
  }

  showRecipe();
}