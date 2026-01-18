let recipes = [
    {
        id: 1,
    title: "Smash Burger",
    image: "images/smash.jpg",
    description: "A crispy-edged, juicy burger smashed flat on the griddle for maximum flavor.",
    ingredients: [
      "500g ground beef (80/20)",
      "Salt & pepper",
      "4 burger buns",
      "Cheese slices (optional)",
      "Lettuce, tomato, pickles",
      "Butter for buns"
    ],
    steps: [
      "Preheat a cast iron skillet or griddle on high heat.",
      "Divide beef into 4 equal balls.",
      "Place one ball on the hot surface and smash it down firmly with a spatula.",
      "Cook 2-3 minutes until edges are crispy, then flip.",
      "Add cheese slice immediately if using; cook another minute.",
      "Toast buns with butter on the skillet.",
      "Assemble burger with lettuce, tomato, pickles, and patties."
    ]
  },
  {
    id: 2,
    title: "Crispy Chicken Wings",
    image: "images/crispychick.jpg",
    description: "Perfectly crispy, spicy wings with a hint of honey and paprika.",
    ingredients: [
      "500g chicken wings",
      "2 tbsp hot sauce",
      "1 tbsp honey",
      "1 tbsp paprika",
      "1/2 tsp garlic powder",
      "Salt and pepper"
    ],
    steps: [
      "Preheat oven to 220°C (425°F).",
      "Mix hot sauce, honey, paprika, garlic powder, salt, and pepper.",
      "Toss wings in the sauce mixture.",
      "Arrange wings on a baking sheet lined with parchment paper.",
      "Bake 25-30 minutes until crispy and cooked through.",
      "Serve hot with extra sauce if desired."
    ]
  },
  {
    id: 3,
    title: "Chicago Deep Dish Pizza",
    image: "images/chicagopizza.jpg",
    description: "Thick crust pizza loaded with cheese, tomato sauce, and your favorite toppings.",
    ingredients: [
      "2 cups all-purpose flour",
      "1 tsp sugar",
      "1 tsp salt",
      "1 packet active dry yeast",
      "3/4 cup warm water",
      "1/4 cup olive oil",
      "2 cups shredded mozzarella cheese",
      "1 can crushed tomatoes",
      "Your choice of toppings"
    ],
    steps: [
      "Activate yeast in warm water with sugar; let foam for 5-10 minutes.",
      "Mix flour and salt, add yeast mixture and oil; knead dough for 5 minutes.",
      "Let dough rise 1 hour in a warm place.",
      "Press dough into a deep dish pizza pan.",
      "Layer cheese first, then toppings, then cover with crushed tomatoes.",
      "Bake at 220°C (425°F) for 30-35 minutes until crust is golden.",
      "Let cool slightly before slicing and serving."
    ]
  },
  {
    id: 4,
    title: "Homemade Pasta",
    image: "images/pasta.jpg",
    description: "Fresh, hearty pasta perfect with your favorite sauce.",
    ingredients: [
      "300g all-purpose flour",
      "3 large eggs",
      "1/2 tsp salt",
      "2 tbsp olive oil"
    ],
    steps: [
      "Mix flour and salt on a clean surface.",
      "Make a well in the center and crack in eggs and oil.",
      "Gradually mix flour into eggs until dough forms.",
      "Knead dough for 10 minutes until smooth.",
      "Rest dough covered for 30 minutes.",
      "Roll out and cut into desired pasta shapes.",
      "Cook in boiling salted water 2-3 minutes until al dente."
    ]
  },
  {
    id: 5,
    title: "Lasagna",
    image: "images/lasagna.jpg",
    description: "Layers of pasta, meat sauce, and cheese baked to perfection.",
    ingredients: [
      "12 lasagna noodles",
      "500g ground beef",
      "2 cups marinara sauce",
      "2 cups ricotta cheese",
      "3 cups shredded mozzarella",
      "1/2 cup grated Parmesan"
    ],
    steps: [
      "Cook noodles according to package, drain.",
      "Brown ground beef; add marinara sauce and simmer 10 minutes.",
      "Spread a layer of meat sauce in baking dish.",
      "Add a layer of noodles, then ricotta, mozzarella, and repeat.",
      "Top with Parmesan cheese.",
      "Bake at 180°C (350°F) for 45 minutes covered, then 15 uncovered.",
      "Let rest 10 minutes before serving."
    ]
  },
  {
    id: 6,
    title: "Fluffy Pancakes",
    image: "images/pancakes.jpg",
    description: "Light and fluffy pancakes perfect for breakfast.",
    ingredients: [
      "1 cup flour",
      "2 tbsp sugar",
      "1 tbsp baking powder",
      "1/2 tsp salt",
      "1 cup milk",
      "1 egg",
      "2 tbsp melted butter"
    ],
    steps: [
      "Mix dry ingredients in a bowl.",
      "Whisk milk, egg, and butter in another bowl.",
      "Combine wet and dry ingredients gently.",
      "Heat a non-stick pan over medium heat.",
      "Pour batter and cook until bubbles form.",
      "Flip and cook another 2 minutes.",
      "Serve with syrup or toppings."
    ]
  },
  {
    id: 7,
    title: "Caesar Salad",
    image: "images/csalad.jpg",
    description: "Crisp romaine tossed in creamy Caesar dressing with croutons and Parmesan.",
    ingredients: [
      "1 head romaine lettuce",
      "1/2 cup Caesar dressing",
      "1/2 cup croutons",
      "1/4 cup grated Parmesan cheese"
    ],
    steps: [
      "Chop romaine lettuce and place in a bowl.",
      "Add Caesar dressing and toss evenly.",
      "Add croutons and Parmesan cheese.",
      "Serve immediately."
    ]
  },
  {
    id: 8,
    title: "Chocolate Chip Cookies",
    image: "images/chipcook.jpg",
    description: "Classic chewy cookies loaded with chocolate chips.",
    ingredients: [
      "1 cup butter, softened",
      "1 cup sugar",
      "2 cups flour",
      "1 tsp baking soda",
      "2 cups chocolate chips",
      "2 eggs"
    ],
    steps: [
      "Preheat oven to 180°C (350°F).",
      "Cream butter and sugar until fluffy.",
      "Add eggs one at a time.",
      "Mix in flour and baking soda.",
      "Stir in chocolate chips.",
      "Drop spoonfuls onto baking sheet.",
      "Bake 10-12 minutes until golden."
    ]
  },
  {
    id: 9,
    title: "Beef Tacos",
    image: "images/beeftacos.jpg",
    description: "Spiced ground beef in crispy taco shells with fresh toppings.",
    ingredients: [
      "500g ground beef",
      "1 packet taco seasoning",
      "8 taco shells",
      "Lettuce, tomato, cheese, salsa"
    ],
    steps: [
      "Brown beef in a skillet.",
      "Add taco seasoning and simmer.",
      "Warm taco shells.",
      "Fill shells with beef and toppings.",
      "Serve immediately."
    ]
  },
  {
    id: 10,
    title: "Greek Salad",
    image: "images/greeksalad.jpg",
    description: "Fresh tomatoes, cucumbers, olives, and feta with a lemon dressing.",
    ingredients: [
      "2 tomatoes",
      "1 cucumber",
      "1/2 cup olives",
      "100g feta cheese",
      "2 tbsp olive oil",
      "1 tbsp lemon juice"
    ],
    steps: [
      "Combine tomatoes, cucumber, and olives.",
      "Drizzle with olive oil and lemon juice.",
      "Toss gently and add feta.",
      "Serve chilled."
    ]
  },
  {
    id: 11,
    title: "Chicken Curry",
    image: "images/chickencurry.jpg",
    description: "Spicy, creamy curry simmered with tender chicken pieces.",
    ingredients: [
      "500g chicken thighs",
      "1 onion",
      "2 cloves garlic",
      "2 tbsp curry powder",
      "1 can coconut milk",
      "2 tbsp oil",
      "Salt"
    ],
    steps: [
      "Heat oil and sauté onion and garlic.",
      "Add chicken and brown.",
      "Stir in curry powder.",
      "Add coconut milk and simmer 20 minutes.",
      "Season and serve with rice."
    ]
  },
  {
    id: 12,
    title: "French Toast",
    image: "images/frenchtoast.jpg",
    description: "Golden, buttery slices of bread soaked in egg custard and fried.",
    ingredients: [
      "4 slices bread",
      "2 eggs",
      "1/2 cup milk",
      "1 tsp cinnamon",
      "1 tbsp sugar",
      "Butter"
    ],
    steps: [
      "Whisk eggs, milk, cinnamon, and sugar.",
      "Dip bread slices in mixture.",
      "Heat butter in pan.",
      "Cook until golden on both sides.",
      "Serve warm."
    ]
  },
  {
    id: 13,
    title: "Guacamole",
    image: "images/guac.jpg",
    description: "Creamy avocado dip with lime and fresh herbs.",
    ingredients: [
      "2 ripe avocados",
      "1 lime",
      "1 tomato",
      "1/4 onion",
      "2 tbsp cilantro",
      "Salt"
    ],
    steps: [
      "Mash avocados.",
      "Add lime juice, tomato, onion, cilantro, and salt.",
      "Mix well.",
      "Serve fresh."
    ]
    }
];