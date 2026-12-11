
const products = [
  // 1. البرغر
  {
    id: 1,
    name: "برغر كلاسيكي",
    description: "خبز بريوش طري، لحم بقري مشوي، جبن شيدر، خس وصلصة منزلية.",
    price: 45,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
    categoryId: 1,
    featured: true,
    customization: {
      enabled: true,
      groups: [
        {
          id: "size",
          name: "اختر الحجم",
          type: "single",
          required: true,
          minSelections: 1,
          maxSelections: 1,
          options: [
            { id: "regular", name: "عادي", price: 0 },
            { id: "double", name: "مضاعف", price: 15 },
          ],
        },
        {
          id: "extras",
          name: "إضافات",
          type: "multiple",
          required: false,
          minSelections: 0,
          maxSelections: 5,
          options: [
            { id: "cheese", name: "جبن إضافي", price: 5 },
            { id: "bacon", name: "بايكون", price: 8 },
            { id: "sauce", name: "صلصة إضافية", price: 3 },
          ],
        },
      ],
    },
  },
  {
    id: 2,
    name: "برغر الدجاج المقرمش",
    description: "دجاج مقرمش، خبز طري، خس طازج، مخلل وصلصة كريمية.",
    price: 42,
    image: "https://images.deliveryhero.io/image/fd-pk/Products/97876981.jpg?width=600",
    categoryId: 1,
    featured: true,
    customization: {
      enabled: true,
      groups: [
        {
          id: "size",
          name: "اختر الحجم",
          type: "single",
          required: true,
          minSelections: 1,
          maxSelections: 1,
          options: [
            { id: "regular", name: "عادي", price: 0 },
            { id: "double", name: "دجاج مضاعف", price: 15 },
          ],
        },
        {
          id: "extras",
          name: "إضافات",
          type: "multiple",
          required: false,
          minSelections: 0,
          maxSelections: 4,
          options: [
            { id: "cheese", name: "جبن شيدر", price: 5 },
            { id: "jalapeno", name: "هالبينو", price: 4 },
            { id: "sauce", name: "صلصة حارة", price: 3 },
          ],
        },
      ],
    },
  },

  // 2. السندويتشات
  {
    id: 3,
    name: "ساندويتش اللحم",
    description: "خبز باغيت محمص، شرائح لحم بقري، طماطم، بصل وخس.",
    price: 43,
    image: "https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/recipe_pics_v2/medium/classic_baguette_sandwich_with_herb-roasted_beef.jpg",
    categoryId: 2,
    featured: true,
    customization: {
      enabled: true,
      groups: [
        {
          id: "extras",
          name: "إضافات",
          type: "multiple",
          required: false,
          minSelections: 0,
          maxSelections: 4,
          options: [
            { id: "cheese", name: "جبن إضافي", price: 5 },
            { id: "egg", name: "بيضة", price: 5 },
            { id: "sauce", name: "صلصة خاصة", price: 3 },
          ],
        },
      ],
    },
  },
  {
    id: 4,
    name: "ساندويتش الدجاج المقرمش",
    description: "دجاج مقرمش، خس، طماطم وصلصة منزلية داخل خبز طري.",
    price: 38,
    image: "https://cdn.promptden.com/images/24c46e09-dfc6-439b-9602-b75677a8d991.jpg",
    categoryId: 2,
    featured: false,
    customization: {
      enabled: true,
      groups: [
        {
          id: "extras",
          name: "إضافات",
          type: "multiple",
          required: false,
          minSelections: 0,
          maxSelections: 4,
          options: [
            { id: "cheese", name: "جبن", price: 5 },
            { id: "pickles", name: "مخلل", price: 3 },
            { id: "sauce", name: "صلصة إضافية", price: 3 },
          ],
        },
      ],
    },
  },

  // 3. البيتزا
  {
    id: 5,
    name: "بيتزا مارغريتا",
    description: "عجينة طازجة، صلصة الطماطم، جبن موزاريلا وأوراق الريحان.",
    price: 45,
    image: "https://deepakshi336-max.github.io/Restaurnt-menu.page/pizza.jpg",
    categoryId: 3,
    featured: true,
    customization: {
      enabled: true,
      groups: [
        {
          id: "size",
          name: "اختر الحجم",
          type: "single",
          required: true,
          minSelections: 1,
          maxSelections: 1,
          options: [
            { id: "small", name: "صغيرة", price: 0 },
            { id: "medium", name: "متوسطة", price: 15 },
            { id: "large", name: "كبيرة", price: 25 },
          ],
        },
        {
          id: "extras",
          name: "إضافات",
          type: "multiple",
          required: false,
          minSelections: 0,
          maxSelections: 4,
          options: [
            { id: "cheese", name: "موزاريلا إضافية", price: 7 },
            { id: "mushroom", name: "فطر", price: 5 },
            { id: "olive", name: "زيتون", price: 4 },
          ],
        },
      ],
    },
  },
  {
    id: 6,
    name: "بيتزا بيبروني",
    description: "صلصة الطماطم، موزاريلا وشرائح البيبروني.",
    price: 55,
    image: "https://p1.zoon.ru/preview/ixcpZB_9MSf2-sbRqLcBeQ/640x800x85/1/6/c/original_68b9ae1ea2133790870d7ff0_68cc9db52265e6.95360114.jpg",
    categoryId: 3,
    featured: true,
    customization: {
      enabled: true,
      groups: [
        {
          id: "size",
          name: "اختر الحجم",
          type: "single",
          required: true,
          minSelections: 1,
          maxSelections: 1,
          options: [
            { id: "small", name: "صغيرة", price: 0 },
            { id: "medium", name: "متوسطة", price: 15 },
            { id: "large", name: "كبيرة", price: 25 },
          ],
        },
        {
          id: "extras",
          name: "إضافات",
          type: "multiple",
          required: false,
          minSelections: 0,
          maxSelections: 3,
          options: [
            { id: "cheese", name: "جبن إضافي", price: 7 },
            { id: "pepperoni", name: "بيبروني إضافي", price: 8 },
          ],
        },
      ],
    },
  },

  // 4. التاكو
  {
    id: 7,
    name: "تاكو الدجاج",
    description: "خبز تورتيلا محشو بالدجاج المتبل، الجبن، البطاطس والصلصة.",
    price: 38,
    image: "https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/food_pics_v2/medium/chicken_cantina_taco.jpg",
    categoryId: 4,
    featured: true,
    customization: {
      enabled: true,
      groups: [
        {
          id: "size",
          name: "اختر الحجم",
          type: "single",
          required: true,
          minSelections: 1,
          maxSelections: 1,
          options: [
            { id: "regular", name: "عادي", price: 0 },
            { id: "large", name: "كبير", price: 12 },
          ],
        },
        {
          id: "extras",
          name: "إضافات",
          type: "multiple",
          required: false,
          minSelections: 0,
          maxSelections: 4,
          options: [
            { id: "cheese", name: "جبن", price: 5 },
            { id: "fries", name: "بطاطس إضافية", price: 5 },
            { id: "sauce", name: "صلصة جبن", price: 4 },
          ],
        },
      ],
    },
  },
  {
    id: 8,
    name: "تاكو اللحم",
    description: "تورتيلا محشوة باللحم المفروم المتبل، الطماطم والخس.",
    price: 45,
    image: "https://tb-static.uber.com/prod/image-proc/processed_images/80d92c24d5cfe39b7e4ba93299126626/1da9a9e826d15157cea1c5bb8696f248.jpeg",
    categoryId: 4,
    featured: false,
    customization: {
      enabled: true,
      groups: [
        {
          id: "extras",
          name: "إضافات",
          type: "multiple",
          required: false,
          minSelections: 0,
          maxSelections: 4,
          options: [
            { id: "cheese", name: "جبن إضافي", price: 5 },
            { id: "jalapeno", name: "هالبينو", price: 4 },
            { id: "guacamole", name: "غواكامولي", price: 6 },
          ],
        },
      ],
    },
  },

  // 5. الوجبات الخفيفة
  {
    id: 9,
    name: "بطاطس مقلية",
    description: "بطاطس ذهبية ومقرمشة تقدم مع صلصة من اختيارك.",
    price: 18,
    image: "https://media.es.wired.com/photos/69d530dc2ec3c6d0cad35d6b/4%3A3/w_7216%2Ch_5412%2Cc_limit/614420426",
    categoryId: 5,
    featured: true,
    customization: {
      enabled: true,
      groups: [
        {
          id: "size",
          name: "اختر الحجم",
          type: "single",
          required: true,
          minSelections: 1,
          maxSelections: 1,
          options: [
            { id: "small", name: "صغير", price: 0 },
            { id: "medium", name: "متوسط", price: 7 },
            { id: "large", name: "كبير", price: 12 },
          ],
        },
        {
          id: "sauce",
          name: "الصلصات",
          type: "multiple",
          required: false,
          minSelections: 0,
          maxSelections: 3,
          options: [
            { id: "mayo", name: "مايونيز", price: 2 },
            { id: "ketchup", name: "كاتشب", price: 2 },
            { id: "cheese", name: "صلصة الجبن", price: 4 },
          ],
        },
      ],
    },
  },
  {
    id: 10,
    name: "ناجتس الدجاج",
    description: "قطع دجاج مقرمشة تقدم مع صلصة لذيذة.",
    price: 28,
    image: "https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/recipe_pics_v2/medium/tender_chicken_nuggets.jpg",
    categoryId: 5,
    featured: false,
    customization: {
      enabled: true,
      groups: [
        {
          id: "quantity",
          name: "عدد القطع",
          type: "single",
          required: true,
          minSelections: 1,
          maxSelections: 1,
          options: [
            { id: "six", name: "6 قطع", price: 0 },
            { id: "nine", name: "9 قطع", price: 10 },
            { id: "twelve", name: "12 قطعة", price: 18 },
          ],
        },
        {
          id: "sauce",
          name: "اختر الصلصة",
          type: "single",
          required: false,
          minSelections: 0,
          maxSelections: 1,
          options: [
            { id: "bbq", name: "باربكيو", price: 0 },
            { id: "mayo", name: "مايونيز", price: 0 },
            { id: "spicy", name: "صلصة حارة", price: 0 },
          ],
        },
      ],
    },
  },

  // 6. الدجاج
  {
    id: 11,
    name: "أجنحة الدجاج",
    description: "أجنحة دجاج متبلة ومشوية تقدم مع صلصة خاصة.",
    price: 35,
   image: "https://www.joesfreshpoultry.com.au/cdn/shop/products/chicken-wings-cooked.jpg?v=1658365193",
    categoryId: 6,
    featured: true,
    customization: {
      enabled: true,
      groups: [
        {
          id: "quantity",
          name: "عدد القطع",
          type: "single",
          required: true,
          minSelections: 1,
          maxSelections: 1,
          options: [
            { id: "six", name: "6 قطع", price: 0 },
            { id: "ten", name: "10 قطع", price: 15 },
            { id: "twelve", name: "12 قطعة", price: 20 },
          ],
        },
        {
          id: "sauce",
          name: "الصلصة",
          type: "single",
          required: false,
          minSelections: 0,
          maxSelections: 1,
          options: [
            { id: "bbq", name: "باربكيو", price: 0 },
            { id: "spicy", name: "حارة", price: 0 },
          ],
        },
      ],
    },
  },
  {
    id: 12,
    name: "صدر دجاج مشوي",
    description: "صدر دجاج مشوي بتوابل خاصة يقدم مع خضروات طازجة.",
    price: 48,
    image: "https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/food_pics_v2/medium/grilled_chicken_steak.jpg",
    categoryId: 6,
    featured: false,
    customization: {
      enabled: true,
      groups: [
        {
          id: "side",
          name: "اختر المرافق",
          type: "single",
          required: true,
          minSelections: 1,
          maxSelections: 1,
          options: [
            { id: "fries", name: "بطاطس مقلية", price: 0 },
            { id: "salad", name: "سلطة", price: 0 },
            { id: "rice", name: "أرز", price: 5 },
          ],
        },
        {
          id: "sauce",
          name: "الصلصة",
          type: "single",
          required: false,
          minSelections: 0,
          maxSelections: 1,
          options: [
            { id: "mushroom", name: "صلصة الفطر", price: 4 },
            { id: "pepper", name: "صلصة الفلفل", price: 4 },
          ],
        },
      ],
    },
  },

  // 7. السلطات
  {
    id: 13,
    name: "سلطة سيزر بالدجاج",
    description: "خس طازج، دجاج مشوي، خبز محمص، جبن بارميزان وصلصة سيزر.",
    price: 38,
    image: "https://images.hindustantimes.com/img/2024/07/08/1000x563/AdobeStock_700061485_1720418394994_1720418419841.jpeg",
    categoryId: 7,
    featured: true,
    customization: {
      enabled: true,
      groups: [
        {
          id: "extras",
          name: "إضافات",
          type: "multiple",
          required: false,
          minSelections: 0,
          maxSelections: 3,
          options: [
            { id: "chicken", name: "دجاج إضافي", price: 10 },
            { id: "cheese", name: "بارميزان إضافي", price: 5 },
            { id: "croutons", name: "خبز محمص", price: 3 },
          ],
        },
      ],
    },
  },
  {
    id: 14,
    name: "سلطة خضراء",
    description: "خس، خيار، طماطم كرزية وخضروات طازجة مع صلصة خفيفة.",
    price: 25,
    image: "https://orders.popskitchen.in/storage/2024/09/image-3.png",
    categoryId: 7,
    featured: false,
    customization: {
      enabled: true,
      groups: [
        {
          id: "dressing",
          name: "اختر الصلصة",
          type: "single",
          required: true,
          minSelections: 1,
          maxSelections: 1,
          options: [
            { id: "lemon", name: "ليمون وزيت الزيتون", price: 0 },
            { id: "ranch", name: "رانش", price: 3 },
            { id: "caesar", name: "سيزر", price: 3 },
          ],
        },
      ],
    },
  },

  // 8. الحلويات
  {
    id: 15,
    name: "دونات الفراولة",
    description: "دونات طرية مغطاة بطبقة من كريمة الفراولة.",
    price: 15,
    image: "https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/food_pics_v2/medium/omg_donut_and_bakery_strawberry_donut.jpg",
    categoryId: 8,
    featured: true,
    customization: {
      enabled: true,
      groups: [
        {
          id: "topping",
          name: "إضافات",
          type: "multiple",
          required: false,
          minSelections: 0,
          maxSelections: 2,
          options: [
            { id: "chocolate", name: "شوكولاتة", price: 3 },
            { id: "sprinkles", name: "حبيبات ملونة", price: 2 },
          ],
        },
      ],
    },
  },
  {
    id: 16,
    name: "براوني بالشوكولاتة",
    description: "قطعة براوني غنية بالشوكولاتة مع صلصة شوكولاتة.",
    price: 22,
    image: "https://sugar-mama-fragrances.com/cdn/shop/files/3f97dd595c822a4a8e9d5874b6f4d49c70fad064.jpg?v=1737968971",
    categoryId: 8,
    featured: false,
    customization: {
      enabled: true,
      groups: [
        {
          id: "extras",
          name: "إضافات",
          type: "multiple",
          required: false,
          minSelections: 0,
          maxSelections: 2,
          options: [
            { id: "icecream", name: "آيس كريم فانيلا", price: 7 },
            { id: "chocolate", name: "صلصة شوكولاتة إضافية", price: 3 },
          ],
        },
      ],
    },
  },

  // 9. العصائر والمشروبات
  {
    id: 17,
    name: "عصير البرتقال الطبيعي",
    description: "عصير برتقال طازج محضر عند الطلب.",
    price: 18,
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600",
    categoryId: 9,
    featured: true,
    customization: {
      enabled: true,
      groups: [
        {
          id: "size",
          name: "اختر الحجم",
          type: "single",
          required: true,
          minSelections: 1,
          maxSelections: 1,
          options: [
            { id: "small", name: "25 سل", price: 0 },
            { id: "large", name: "40 سل", price: 7 },
          ],
        },
        {
          id: "sugar",
          name: "السكر",
          type: "single",
          required: false,
          minSelections: 0,
          maxSelections: 1,
          options: [
            { id: "normal", name: "سكر عادي", price: 0 },
            { id: "less", name: "قليل السكر", price: 0 },
            { id: "none", name: "بدون سكر", price: 0 },
          ],
        },
      ],
    },
  },
  {
    id: 18,
    name: "ليموناضة بالنعناع",
    description: "مشروب منعش بالليمون الطازج، النعناع والماء البارد.",
    price: 20,
    image: "https://www.bennasafi.com/media/large/1622125152_site.limounadha.png",
    categoryId: 9,
    featured: false,
    customization: {
      enabled: true,
      groups: [
        {
          id: "size",
          name: "اختر الحجم",
          type: "single",
          required: true,
          minSelections: 1,
          maxSelections: 1,
          options: [
            { id: "small", name: "25 سل", price: 0 },
            { id: "large", name: "40 سل", price: 7 },
          ],
        },
        {
          id: "sugar",
          name: "السكر",
          type: "single",
          required: false,
          minSelections: 0,
          maxSelections: 1,
          options: [
            { id: "normal", name: "عادي", price: 0 },
            { id: "less", name: "قليل السكر", price: 0 },
          ],
        },
      ],
    },
  },

  // 10. الميلك شيك
  {
    id: 19,
    name: "ميلك شيك بالشوكولاتة",
    description: "حليب طازج ممزوج بالشوكولاتة مع كريمة مخفوقة.",
    price: 28,
   image: "https://www.takeawaysupplies.co.uk/media/catalog/product/cache/01e9dd511e60abde8818d6c45393ac74/c/h/choc_milkshake_syrup.png",
    categoryId: 10,
    featured: true,
    customization: {
      enabled: true,
      groups: [
        {
          id: "size",
          name: "اختر الحجم",
          type: "single",
          required: true,
          minSelections: 1,
          maxSelections: 1,
          options: [
            { id: "regular", name: "عادي", price: 0 },
            { id: "large", name: "كبير", price: 8 },
          ],
        },
        {
          id: "extras",
          name: "إضافات",
          type: "multiple",
          required: false,
          minSelections: 0,
          maxSelections: 3,
          options: [
            { id: "cream", name: "كريمة مخفوقة", price: 4 },
            { id: "chocolate", name: "صلصة شوكولاتة", price: 3 },
          ],
        },
      ],
    },
  },
  {
    id: 20,
    name: "ميلك شيك بالفراولة",
    description: "ميلك شيك كريمي بالفراولة الطازجة والحليب.",
    price: 28,
    image: "https://sc02.alicdn.com/kf/Hcc973d52fb354204a9b42f95ec040dd4E.png",
    categoryId: 10,
    featured: false,
    customization: {
      enabled: true,
      groups: [
        {
          id: "size",
          name: "اختر الحجم",
          type: "single",
          required: true,
          minSelections: 1,
          maxSelections: 1,
          options: [
            { id: "regular", name: "عادي", price: 0 },
            { id: "large", name: "كبير", price: 8 },
          ],
        },
        {
          id: "extras",
          name: "إضافات",
          type: "multiple",
          required: false,
          minSelections: 0,
          maxSelections: 3,
          options: [
            { id: "cream", name: "كريمة مخفوقة", price: 4 },
            { id: "strawberry", name: "قطع فراولة", price: 5 },
          ],
        },
      ],
    },
  },
];

export default products;
