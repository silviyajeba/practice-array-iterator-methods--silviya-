/*Task 1: Create the Order System 
Create a multi-dimensional array called orders with two rows: 
● The first row stores three drink orders (e.g., “Latte”, “Tea”, “Espresso”). 
● The second row stores three pastry orders (e.g., “Croissant”, “Muffin”, 
“Bagel”).*/
let orders = [
  ["Latte", "Tea", "Espresso"],   // First row: drink orders
  ["Croissant", "Muffin", "Bagel"] // Second row: pastry orders
];

//Task 2: Log the number of drinks and number of pastries by using .length on each 
//row
console.log(orders[0].length);
console.log(orders[1].length);

//Task 3: Access Orders Using Bracket Notation  
/*Use bracket notation to log a specific drink and a specific pastry using 
hardcoded numbers. For example, you might want to log the first drink and last 
pastry. Do this for three combinations. */
// First drink and last pastry
console.log("First drink:", orders[0][0]);      // "Latte"
console.log("Last pastry:", orders[1][2]);     // "Bagel"

// Second drink and second pastry
console.log("Second drink:", orders[0][1]);    // "Tea"
console.log("Second pastry:", orders[1][1]);   // "Muffin"

// Third drink and first pastry
console.log("Third drink:", orders[0][2]);     // "Espresso"
console.log("First pastry:", orders[1][0]);    // "Croissant"

//Task 4: Access Orders Dynamically with Variables
// Example variables
let drinkRow = 0;        // drinks are in the first row
let pastryRow = 1;       // pastries are in the second row

let firstDrinkIndex = 0;
let lastPastryIndex = 2;

// Access dynamically using variables
console.log("Drink:", orders[drinkRow][firstDrinkIndex]);   // "Latte"
console.log("Pastry:", orders[pastryRow][lastPastryIndex]); // "Bagel"

/*Task 5: Write a loop that logs all the items in the drink category, ensuring the loop 
dynamically adjusts to the number of items using .length.*/

// First row contains drinks
for (let i = 0; i < orders[0].length; i++) {
  console.log(orders[0][i]);
}

/*Task 6: Add a New Order & Track Length 
Suppose a new order has been placed: a customer ordered a flat white. Add “flat 
white” to the drinks category dynamically. Log the updated number of drinks after 
the addition. 
Declare two variables and use them with bracket notation to log the selected order 
dynamically. */

// 1. Add "flat white" to the drinks category dynamically
orders[0].push("Flat White");

// 2. Log the updated number of drinks
console.log("Number of drinks now:", orders[0].length);

// 3. Declare two variables for dynamic access
let drinksRow = 0;            // drinks are in the first row
let drinkIndex = orders[0].length - 1; // index of the newly added drink

// 4. Log the newly added order dynamically using the variables
console.log("Newly added drink:", orders[drinkRow][drinkIndex]);