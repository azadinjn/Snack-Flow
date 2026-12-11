const products = [
  // 1. Burgers
  {
    id: 1,
    name: "Burger classique",
    description: "Pain brioché moelleux, steak de bœuf grillé, cheddar, laitue et sauce maison.",
    price: 45,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
    categoryId: 1,
    featured: true,
    customization: {
      enabled: true,
      groups: [
        {
          id: "size",
          name: "Choisissez la taille",
          type: "single",
          required: true,
          minSelections: 1,
          maxSelections: 1,
          options: [
            { id: "regular", name: "Normal", price: 0 },
            { id: "double", name: "Double", price: 15 },
          ],
        },
        {
          id: "extras",
          name: "Suppléments",
          type: "multiple",
          required: false,
          minSelections: 0,
          maxSelections: 5,
          options: [
            { id: "cheese", name: "Fromage supplémentaire", price: 5 },
            { id: "bacon", name: "Bacon", price: 8 },
            { id: "sauce", name: "Sauce supplémentaire", price: 3 },
          ],
        },
      ],
    },
  },
  {
    id: 2,
    name: "Burger au poulet croustillant",
    description: "Poulet croustillant, pain moelleux, laitue fraîche, cornichons et sauce crémeuse.",
    price: 42,
    image: "https://images.deliveryhero.io/image/fd-pk/Products/97876981.jpg?width=600",
    categoryId: 1,
    featured: true,
    customization: {
      enabled: true,
      groups: [
        {
          id: "size",
          name: "Choisissez la taille",
          type: "single",
          required: true,
          minSelections: 1,
          maxSelections: 1,
          options: [
            { id: "regular", name: "Normal", price: 0 },
            { id: "double", name: "Double poulet", price: 15 },
          ],
        },
        {
          id: "extras",
          name: "Suppléments",
          type: "multiple",
          required: false,
          minSelections: 0,
          maxSelections: 4,
          options: [
            { id: "cheese", name: "Cheddar", price: 5 },
            { id: "jalapeno", name: "Jalapeños", price: 4 },
            { id: "sauce", name: "Sauce piquante", price: 3 },
          ],
        },
      ],
    },
  },

  // 2. Sandwichs
  {
    id: 3,
    name: "Sandwich au bœuf",
    description: "Baguette toastée, tranches de bœuf, tomates, oignons et laitue.",
    price: 43,
    image: "https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/recipe_pics_v2/medium/classic_baguette_sandwich_with_herb-roasted_beef.jpg",
    categoryId: 2,
    featured: true,
    customization: {
      enabled: true,
      groups: [
        {
          id: "extras",
          name: "Suppléments",
          type: "multiple",
          required: false,
          minSelections: 0,
          maxSelections: 4,
          options: [
            { id: "cheese", name: "Fromage supplémentaire", price: 5 },
            { id: "egg", name: "Œuf", price: 5 },
            { id: "sauce", name: "Sauce spéciale", price: 3 },
          ],
        },
      ],
    },
  },
  {
    id: 4,
    name: "Sandwich au poulet croustillant",
    description: "Poulet croustillant, laitue, tomates et sauce maison dans un pain moelleux.",
    price: 38,
    image: "https://cdn.promptden.com/images/24c46e09-dfc6-439b-9602-b75677a8d991.jpg",
    categoryId: 2,
    featured: false,
    customization: {
      enabled: true,
      groups: [
        {
          id: "extras",
          name: "Suppléments",
          type: "multiple",
          required: false,
          minSelections: 0,
          maxSelections: 4,
          options: [
            { id: "cheese", name: "Fromage", price: 5 },
            { id: "pickles", name: "Cornichons", price: 3 },
            { id: "sauce", name: "Sauce supplémentaire", price: 3 },
          ],
        },
      ],
    },
  },

  // 3. Pizzas
  {
    id: 5,
    name: "Pizza Margherita",
    description: "Pâte fraîche, sauce tomate, mozzarella et feuilles de basilic.",
    price: 45,
    image: "https://deepakshi336-max.github.io/Restaurnt-menu.page/pizza.jpg",
    categoryId: 3,
    featured: true,
    customization: {
      enabled: true,
      groups: [
        {
          id: "size",
          name: "Choisissez la taille",
          type: "single",
          required: true,
          minSelections: 1,
          maxSelections: 1,
          options: [
            { id: "small", name: "Petite", price: 0 },
            { id: "medium", name: "Moyenne", price: 15 },
            { id: "large", name: "Grande", price: 25 },
          ],
        },
        {
          id: "extras",
          name: "Suppléments",
          type: "multiple",
          required: false,
          minSelections: 0,
          maxSelections: 4,
          options: [
            { id: "cheese", name: "Mozzarella supplémentaire", price: 7 },
            { id: "mushroom", name: "Champignons", price: 5 },
            { id: "olive", name: "Olives", price: 4 },
          ],
        },
      ],
    },
  },
  {
    id: 6,
    name: "Pizza Pepperoni",
    description: "Sauce tomate, mozzarella et tranches de pepperoni.",
    price: 55,
    image: "https://p1.zoon.ru/preview/ixcpZB_9MSf2-sbRqLcBeQ/640x800x85/1/6/c/original_68b9ae1ea2133790870d7ff0_68cc9db52265e6.95360114.jpg",
    categoryId: 3,
    featured: true,
    customization: {
      enabled: true,
      groups: [
        {
          id: "size",
          name: "Choisissez la taille",
          type: "single",
          required: true,
          minSelections: 1,
          maxSelections: 1,
          options: [
            { id: "small", name: "Petite", price: 0 },
            { id: "medium", name: "Moyenne", price: 15 },
            { id: "large", name: "Grande", price: 25 },
          ],
        },
        {
          id: "extras",
          name: "Suppléments",
          type: "multiple",
          required: false,
          minSelections: 0,
          maxSelections: 3,
          options: [
            { id: "cheese", name: "Fromage supplémentaire", price: 7 },
            { id: "pepperoni", name: "Pepperoni supplémentaire", price: 8 },
          ],
        },
      ],
    },
  },

  // 4. Tacos
  {
    id: 7,
    name: "Tacos au poulet",
    description: "Tortilla garnie de poulet mariné, fromage, frites et sauce.",
    price: 38,
    image: "https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/food_pics_v2/medium/chicken_cantina_taco.jpg",
    categoryId: 4,
    featured: true,
    customization: {
      enabled: true,
      groups: [
        {
          id: "size",
          name: "Choisissez la taille",
          type: "single",
          required: true,
          minSelections: 1,
          maxSelections: 1,
          options: [
            { id: "regular", name: "Normal", price: 0 },
            { id: "large", name: "Grand", price: 12 },
          ],
        },
        {
          id: "extras",
          name: "Suppléments",
          type: "multiple",
          required: false,
          minSelections: 0,
          maxSelections: 4,
          options: [
            { id: "cheese", name: "Fromage", price: 5 },
            { id: "fries", name: "Frites supplémentaires", price: 5 },
            { id: "sauce", name: "Sauce fromagère", price: 4 },
          ],
        },
      ],
    },
  },
  {
    id: 8,
    name: "Tacos au bœuf",
    description: "Tortilla garnie de viande hachée marinée, de tomates et de laitue.",
    price: 45,
    image: "https://tb-static.uber.com/prod/image-proc/processed_images/80d92c24d5cfe39b7e4ba93299126626/1da9a9e826d15157cea1c5bb8696f248.jpeg",
    categoryId: 4,
    featured: false,
    customization: {
      enabled: true,
      groups: [
        {
          id: "extras",
          name: "Suppléments",
          type: "multiple",
          required: false,
          minSelections: 0,
          maxSelections: 4,
          options: [
            { id: "cheese", name: "Fromage supplémentaire", price: 5 },
            { id: "jalapeno", name: "Jalapeños", price: 4 },
            { id: "guacamole", name: "Guacamole", price: 6 },
          ],
        },
      ],
    },
  },

  // 5. Snacks
  {
    id: 9,
    name: "Frites",
    description: "Frites dorées et croustillantes servies avec la sauce de votre choix.",
    price: 18,
    image: "https://media.es.wired.com/photos/69d530dc2ec3c6d0cad35d6b/4%3A3/w_7216%2Ch_5412%2Cc_limit/614420426",
    categoryId: 5,
    featured: true,
    customization: {
      enabled: true,
      groups: [
        {
          id: "size",
          name: "Choisissez la taille",
          type: "single",
          required: true,
          minSelections: 1,
          maxSelections: 1,
          options: [
            { id: "small", name: "Petite", price: 0 },
            { id: "medium", name: "Moyenne", price: 7 },
            { id: "large", name: "Grande", price: 12 },
          ],
        },
        {
          id: "sauce",
          name: "Sauces",
          type: "multiple",
          required: false,
          minSelections: 0,
          maxSelections: 3,
          options: [
            { id: "mayo", name: "Mayonnaise", price: 2 },
            { id: "ketchup", name: "Ketchup", price: 2 },
            { id: "cheese", name: "Sauce au fromage", price: 4 },
          ],
        },
      ],
    },
  },
  {
    id: 10,
    name: "Nuggets de poulet",
    description: "Morceaux de poulet croustillants servis avec une délicieuse sauce.",
    price: 28,
    image: "https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/recipe_pics_v2/medium/tender_chicken_nuggets.jpg",
    categoryId: 5,
    featured: false,
    customization: {
      enabled: true,
      groups: [
        {
          id: "quantity",
          name: "Nombre de pièces",
          type: "single",
          required: true,
          minSelections: 1,
          maxSelections: 1,
          options: [
            { id: "six", name: "6 pièces", price: 0 },
            { id: "nine", name: "9 pièces", price: 10 },
            { id: "twelve", name: "12 pièces", price: 18 },
          ],
        },
        {
          id: "sauce",
          name: "Choisissez la sauce",
          type: "single",
          required: false,
          minSelections: 0,
          maxSelections: 1,
          options: [
            { id: "bbq", name: "Sauce barbecue", price: 0 },
            { id: "mayo", name: "Mayonnaise", price: 0 },
            { id: "spicy", name: "Sauce piquante", price: 0 },
          ],
        },
      ],
    },
  },

  // 6. Poulet
  {
    id: 11,
    name: "Ailes de poulet",
    description: "Ailes de poulet marinées et grillées, servies avec une sauce spéciale.",
    price: 35,
    image: "https://www.joesfreshpoultry.com.au/cdn/shop/products/chicken-wings-cooked.jpg?v=1658365193",
    categoryId: 6,
    featured: true,
    customization: {
      enabled: true,
      groups: [
        {
          id: "quantity",
          name: "Nombre de pièces",
          type: "single",
          required: true,
          minSelections: 1,
          maxSelections: 1,
          options: [
            { id: "six", name: "6 pièces", price: 0 },
            { id: "ten", name: "10 pièces", price: 15 },
            { id: "twelve", name: "12 pièces", price: 20 },
          ],
        },
        {
          id: "sauce",
          name: "Sauce",
          type: "single",
          required: false,
          minSelections: 0,
          maxSelections: 1,
          options: [
            { id: "bbq", name: "Sauce barbecue", price: 0 },
            { id: "spicy", name: "Sauce piquante", price: 0 },
          ],
        },
      ],
    },
  },
  {
    id: 12,
    name: "Blanc de poulet grillé",
    description: "Blanc de poulet grillé aux épices spéciales, servi avec des légumes frais.",
    price: 48,
    image: "https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/food_pics_v2/medium/grilled_chicken_steak.jpg",
    categoryId: 6,
    featured: false,
    customization: {
      enabled: true,
      groups: [
        {
          id: "side",
          name: "Choisissez l'accompagnement",
          type: "single",
          required: true,
          minSelections: 1,
          maxSelections: 1,
          options: [
            { id: "fries", name: "Frites", price: 0 },
            { id: "salad", name: "Salade", price: 0 },
            { id: "rice", name: "Riz", price: 5 },
          ],
        },
        {
          id: "sauce",
          name: "Sauce",
          type: "single",
          required: false,
          minSelections: 0,
          maxSelections: 1,
          options: [
            { id: "mushroom", name: "Sauce aux champignons", price: 4 },
            { id: "pepper", name: "Sauce au poivre", price: 4 },
          ],
        },
      ],
    },
  },

  // 7. Salades
  {
    id: 13,
    name: "Salade César au poulet",
    description: "Laitue fraîche, poulet grillé, croûtons, parmesan et sauce César.",
    price: 38,
    image: "https://images.hindustantimes.com/img/2024/07/08/1000x563/AdobeStock_700061485_1720418394994_1720418419841.jpeg",
    categoryId: 7,
    featured: true,
    customization: {
      enabled: true,
      groups: [
        {
          id: "extras",
          name: "Suppléments",
          type: "multiple",
          required: false,
          minSelections: 0,
          maxSelections: 3,
          options: [
            { id: "chicken", name: "Poulet supplémentaire", price: 10 },
            { id: "cheese", name: "Parmesan supplémentaire", price: 5 },
            { id: "croutons", name: "Croûtons", price: 3 },
          ],
        },
      ],
    },
  },
  {
    id: 14,
    name: "Salade verte",
    description: "Laitue, concombre, tomates cerises et légumes frais avec une sauce légère.",
    price: 25,
    image: "https://orders.popskitchen.in/storage/2024/09/image-3.png",
    categoryId: 7,
    featured: false,
    customization: {
      enabled: true,
      groups: [
        {
          id: "dressing",
          name: "Choisissez la sauce",
          type: "single",
          required: true,
          minSelections: 1,
          maxSelections: 1,
          options: [
            { id: "lemon", name: "Citron et huile d'olive", price: 0 },
            { id: "ranch", name: "Sauce ranch", price: 3 },
            { id: "caesar", name: "Sauce César", price: 3 },
          ],
        },
      ],
    },
  },

  // 8. Desserts
  {
    id: 15,
    name: "Donut à la fraise",
    description: "Donut moelleux recouvert d'un glaçage à la crème de fraise.",
    price: 15,
    image: "https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/food_pics_v2/medium/omg_donut_and_bakery_strawberry_donut.jpg",
    categoryId: 8,
    featured: true,
    customization: {
      enabled: true,
      groups: [
        {
          id: "topping",
          name: "Suppléments",
          type: "multiple",
          required: false,
          minSelections: 0,
          maxSelections: 2,
          options: [
            { id: "chocolate", name: "Chocolat", price: 3 },
            { id: "sprinkles", name: "Vermicelles colorés", price: 2 },
          ],
        },
      ],
    },
  },
  {
    id: 16,
    name: "Brownie au chocolat",
    description: "Un brownie riche en chocolat accompagné d'une sauce au chocolat.",
    price: 22,
    image: "https://sugar-mama-fragrances.com/cdn/shop/files/3f97dd595c822a4a8e9d5874b6f4d49c70fad064.jpg?v=1737968971",
    categoryId: 8,
    featured: false,
    customization: {
      enabled: true,
      groups: [
        {
          id: "extras",
          name: "Suppléments",
          type: "multiple",
          required: false,
          minSelections: 0,
          maxSelections: 2,
          options: [
            { id: "icecream", name: "Glace à la vanille", price: 7 },
            { id: "chocolate", name: "Sauce au chocolat supplémentaire", price: 3 },
          ],
        },
      ],
    },
  },

  // 9. Jus et boissons
  {
    id: 17,
    name: "Jus d'orange frais",
    description: "Jus d'orange frais préparé à la commande.",
    price: 18,
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600",
    categoryId: 9,
    featured: true,
    customization: {
      enabled: true,
      groups: [
        {
          id: "size",
          name: "Choisissez la taille",
          type: "single",
          required: true,
          minSelections: 1,
          maxSelections: 1,
          options: [
            { id: "small", name: "25 cl", price: 0 },
            { id: "large", name: "40 cl", price: 7 },
          ],
        },
        {
          id: "sugar",
          name: "Sucre",
          type: "single",
          required: false,
          minSelections: 0,
          maxSelections: 1,
          options: [
            { id: "normal", name: "Sucre normal", price: 0 },
            { id: "less", name: "Peu sucré", price: 0 },
            { id: "none", name: "Sans sucre", price: 0 },
          ],
        },
      ],
    },
  },
  {
    id: 18,
    name: "Citronnade à la menthe",
    description: "Boisson rafraîchissante au citron frais, à la menthe et à l'eau fraîche.",
    price: 20,
    image: "https://www.bennasafi.com/media/large/1622125152_site.limounadha.png",
    categoryId: 9,
    featured: false,
    customization: {
      enabled: true,
      groups: [
        {
          id: "size",
          name: "Choisissez la taille",
          type: "single",
          required: true,
          minSelections: 1,
          maxSelections: 1,
          options: [
            { id: "small", name: "25 cl", price: 0 },
            { id: "large", name: "40 cl", price: 7 },
          ],
        },
        {
          id: "sugar",
          name: "Sucre",
          type: "single",
          required: false,
          minSelections: 0,
          maxSelections: 1,
          options: [
            { id: "normal", name: "Normal", price: 0 },
            { id: "less", name: "Peu sucré", price: 0 },
          ],
        },
      ],
    },
  },

  // 10. Milkshakes
  {
    id: 19,
    name: "Milkshake au chocolat",
    description: "Lait frais mixé avec du chocolat et de la crème fouettée.",
    price: 28,
    image: "https://www.takeawaysupplies.co.uk/media/catalog/product/cache/01e9dd511e60abde8818d6c45393ac74/c/h/choc_milkshake_syrup.png",
    categoryId: 10,
    featured: true,
    customization: {
      enabled: true,
      groups: [
        {
          id: "size",
          name: "Choisissez la taille",
          type: "single",
          required: true,
          minSelections: 1,
          maxSelections: 1,
          options: [
            { id: "regular", name: "Normal", price: 0 },
            { id: "large", name: "Grand", price: 8 },
          ],
        },
        {
          id: "extras",
          name: "Suppléments",
          type: "multiple",
          required: false,
          minSelections: 0,
          maxSelections: 3,
          options: [
            { id: "cream", name: "Crème fouettée", price: 4 },
            { id: "chocolate", name: "Sauce au chocolat", price: 3 },
          ],
        },
      ],
    },
  },
  {
    id: 20,
    name: "Milkshake à la fraise",
    description: "Milkshake onctueux à la fraise fraîche et au lait.",
    price: 28,
    image: "https://sc02.alicdn.com/kf/Hcc973d52fb354204a9b42f95ec040dd4E.png",
    categoryId: 10,
    featured: false,
    customization: {
      enabled: true,
      groups: [
        {
          id: "size",
          name: "Choisissez la taille",
          type: "single",
          required: true,
          minSelections: 1,
          maxSelections: 1,
          options: [
            { id: "regular", name: "Normal", price: 0 },
            { id: "large", name: "Grand", price: 8 },
          ],
        },
        {
          id: "extras",
          name: "Suppléments",
          type: "multiple",
          required: false,
          minSelections: 0,
          maxSelections: 3,
          options: [
            { id: "cream", name: "Crème fouettée", price: 4 },
            { id: "strawberry", name: "Morceaux de fraise", price: 5 },
          ],
        },
      ],
    },
  },
];

export default products;
