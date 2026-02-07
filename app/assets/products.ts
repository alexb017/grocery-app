const products = [
  {
    id: "1",
    name: "Potato",
    price: 133,
    image_url:
      "https://res.cloudinary.com/drbu50m1e/image/upload/v1770504264/grocery-app/potato-img_njoqgq.png",
    category: "Vegetable",
    supplier: "Fresh Farms",
    description: "A starchy tuber that is a staple food in many cultures.",
  },
  {
    id: "2",
    name: "Carrot",
    price: 99,
    image_url:
      "https://res.cloudinary.com/drbu50m1e/image/upload/v1770504376/grocery-app/carrot-img_bbxnlu.png",
    category: "Vegetable",
    supplier: "Green Valley",
    description:
      "A root vegetable, usually orange in color, known for its sweet flavor and crunchy texture.",
  },
  {
    id: "3",
    name: "Apple",
    price: 150,
    image_url:
      "https://res.cloudinary.com/drbu50m1e/image/upload/v1770504402/grocery-app/green-apple-img_dm8l4t.png",
    category: "Fruit",
    supplier: "Orchard Goods",
    description:
      "A sweet, edible fruit produced by an apple tree, commonly red, green, or yellow in color.",
  },
  {
    id: "4",
    name: "Banana",
    price: 120,
    image_url:
      "https://res.cloudinary.com/drbu50m1e/image/upload/v1770504425/grocery-app/banana-img_lfjahm.png",
    category: "Fruit",
    supplier: "Tropical Traders",
    description:
      "A long, curved fruit with a yellow skin and soft, sweet flesh inside.",
  },
  {
    id: "5",
    name: "Broccoli",
    price: 200,
    image_url:
      "https://res.cloudinary.com/drbu50m1e/image/upload/v1770504443/grocery-app/broccoli-img_t9x6lo.png",
    category: "Vegetable",
    supplier: "Healthy Harvest",
    description:
      "A green vegetable with a tree-like structure, known for its high nutritional value.",
  },
  {
    id: "6",
    name: "Strawberry",
    price: 250,
    image_url:
      "https://res.cloudinary.com/drbu50m1e/image/upload/v1770504462/grocery-app/strawberry-img_pcrkzx.png",
    category: "Fruit",
    supplier: "Berry Best",
    description:
      "A red, juicy fruit with tiny seeds on its surface, known for its sweet flavor.",
  },
  {
    id: "7",
    name: "Freshy Orange",
    price: 180,
    image_url:
      "https://res.cloudinary.com/drbu50m1e/image/upload/v1770504751/grocery-app/orange-img_igshix.png",
    category: "Fruit",
    supplier: "Citrus Co.",
    description:
      "A citrus fruit with a bright orange skin and juicy, sweet-tart flesh inside.",
  },
  {
    id: "8",
    name: "Mango",
    price: 300,
    image_url:
      "https://res.cloudinary.com/drbu50m1e/image/upload/v1770504990/grocery-app/mango-img_j3dmk9.png",
    category: "Fruit",
    supplier: "Exotic Eats",
    description:
      "A tropical fruit with a sweet, juicy flesh and a large seed in the center.",
  },
  {
    id: "9",
    name: "Cucumber",
    price: 110,
    image_url:
      "https://res.cloudinary.com/drbu50m1e/image/upload/v1770505080/grocery-app/cucumber-img_o9x97s.png",
    category: "Vegetable",
    supplier: "Cool Crops",
    description:
      "A long, green vegetable with a crisp texture, often used in salads and sandwiches.",
  },
  {
    id: "10",
    name: "Grapes",
    price: 220,
    image_url:
      "https://res.cloudinary.com/drbu50m1e/image/upload/v1770505162/grocery-app/grapes-img_c5cvkd.png",
    category: "Fruit",
    supplier: "Vineyard Ventures",
    description:
      "Small, round fruits that grow in clusters on vines, available in various colors such as green, red, and purple.",
  },
  {
    id: "11",
    name: "Lettuce",
    price: 130,
    image_url:
      "https://res.cloudinary.com/drbu50m1e/image/upload/v1770505556/grocery-app/lettuce-img_fjambg.png",
    category: "Vegetable",
    supplier: "Fresh Farms",
    description:
      "A leafy green vegetable commonly used in salads and sandwiches for its crisp texture.",
  },
  {
    id: "12",
    name: "Pineapple",
    price: 280,
    image_url: "",
    category: "Fruit",
    supplier: "Tropical Traders",
    description:
      "A tropical fruit with a spiky exterior and sweet, tangy flesh inside.",
  },
  {
    id: "13",
    name: "Onion",
    price: 90,
    image_url: "",
    category: "Vegetable",
    supplier: "Green Valley",
    description:
      "A bulbous vegetable known for its pungent flavor and aroma, commonly used as a base in cooking.",
  },
  {
    id: "14",
    name: "Blueberry",
    price: 260,
    image_url: "",
    category: "Fruit",
    supplier: "Berry Best",
    description:
      "A small, round fruit with a deep blue color, known for its sweet taste and high antioxidant content.",
  },
  {
    id: "15",
    name: "Milk",
    price: 80,
    image_url: "",
    category: "Dairy",
    supplier: "Dairy Delight",
    description:
      "A nutritious liquid produced by mammals, commonly consumed as a beverage and used in cooking and baking.",
  },
  {
    id: "16",
    name: "Cheese",
    price: 150,
    image_url: "",
    category: "Dairy",
    supplier: "Cheesy Choices",
    description:
      "A dairy product made from curdled or cultured milk, available in various flavors and textures.",
  },
  {
    id: "17",
    name: "Yogurt",
    price: 100,
    image_url: "",
    category: "Dairy",
    supplier: "Dairy Delight",
    description:
      "A creamy dairy product made by fermenting milk with beneficial bacteria, often enjoyed as a snack or breakfast item.",
  },
  {
    id: "18",
    name: "Butter",
    price: 120,
    image_url: "",
    category: "Dairy",
    supplier: "Creamy Creations",
    description:
      "A solid dairy product made by churning cream, commonly used in cooking, baking, and as a spread.",
  },
  {
    id: "19",
    name: "Eggs",
    price: 140,
    image_url: "",
    category: "Dairy",
    supplier: "Farm Fresh",
    description:
      "A versatile food product laid by female birds, commonly used in cooking and baking.",
  },
  {
    id: "20",
    name: "Avocado",
    price: 230,
    image_url: "",
    category: "Fruit",
    supplier: "Exotic Eats",
    description:
      "A creamy-textured fruit with a rich flavor, often used in salads, spreads, and smoothies.",
  },
];

export default products;
