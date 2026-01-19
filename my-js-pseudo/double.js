let names = ["Alice", "Bob", "Suzi"];

let welcomeMessages = names.map((name) => {
  return "Welcome " + name;
});

console.log(welcomeMessages); // Output: ["Welcome Alice", "Welcome Bob", "Welcome Suzi"]
