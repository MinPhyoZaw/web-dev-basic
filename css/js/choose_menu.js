let menu = [
  {
    "id": 1,
    "name": "Kung Pao Chicken",
    "price": 850,
    "type": "chicken",
    "inStock": true
  },
  {
    "id": 2,
    "name": "Sweet and Sour Pork",
    "price": 780,
    "type": "pork",
    "inStock": true
  },
  {
    "id": 3,
    "name": "Fried Rice",
    "price": 500,
    "type": "veg",
    "inStock": true
  },
  {
    "id": 4,
    "name": "Chow Mein",
    "price": 600,
    "type": "veg",
    "inStock": false
  },
  {
    "id": 5,
    "name": "Mapo Tofu",
    "price": 550,
    "type": "veg",
    "inStock": true
  },
  {
    "id": 6,
    "name": "Spring Rolls",
    "price": 400,
    "type": "veg",
    "inStock": true
  },
  {
    "id": 7,
    "name": "Hot and Sour Soup",
    "price": 450,
    "type": "chicken",
    "inStock": false
  },
  {
    "id": 8,
    "name": "Peking Duck",
    "price": 1500,
    "type": "pork",
    "inStock": true
  },
  {
    "id": 9,
    "name": "Szechuan Beef",
    "price": 900,
    "type": "beef",
    "inStock": true
  },
  {
    "id": 10,
    "name": "Steamed Dumplings",
    "price": 650,
    "type": "pork",
    "inStock": false
  }
];

let menuByID = menu.find(m => m.id ===3); //one element
let menuByType = menu.filter(m => m.type === 'chicken' && m.inStock === true).map(m => m.name);



let menuByPrice = menu.filter(m => m.price <= 1500 && m.inStock ===true);
let final_menu = menuByPrice.map(m => m.name);

console.log(final_menu);
