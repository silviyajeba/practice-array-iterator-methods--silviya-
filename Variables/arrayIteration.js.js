/*Task 1: Using forEach() 
1. Create an array of five of your favorite cities. 
2. Use forEach( ) to log each city name to the console in uppercase. 
3. Submit the output format by adding comments to the code. */
// 1. Create an array of five favorite cities
let favoriteCities = ["chennai", "bangalore", "madurai", "london", "calcutta"];

// 2. Use forEach() to log each city in uppercase
favoriteCities.forEach(city => {
    console.log(city.toUpperCase());
});

/*output:
CHENNAI
BANGALORE
MADURAI
LONDON
CALCUTTA*/

/*Task 2: Transforming with map() 
1. Create an array called numbers with the numbers 1-5. 
2. Use map( ) to create an array where each number is squared. Call this array 
squares. 
3. Log the new array.
4. Submit the output by adding comments to the code. 
*/

// 1. Create an array with numbers 1-5
let numbers = [1, 2, 3, 4, 5];

// 2. Use map() to create an array where each number is squared
let squares = numbers.map(num => num * num);

console.log(squares);

/*output
  [ 1, 4, 9, 16, 25 ]*/

 
/*Task 3: Filtering with filter() 
1. Create an array called scores containing the numbers 85, 42, 90, 75, 30, and 
100. 
2. Use filter ( ) to create a new array containing only the scores greater than or 
equal to 80. Call this array highScores. 
3. Log the new array. 
4. Submit the output by adding comments to the code.*/

// Task 3: Filtering with filter()

// 1. Create an array of scores
let scores = [85, 42, 90, 75, 30, 100];

// 2. Use filter() to create a new array with scores >= 80
let highScores = scores.filter(score => score >= 80);

// 3. Log the new array
console.log(highScores);

// 4. output:
// [85, 90, 100]

/*Task 4: Finding with find() and findIndex() 
1. Create an array called favoriteFood that contains a list of your favorite 
dishes. Try to add 5 or 6 elements. 
2. Use find() to locate the first food with more than 4 letters. 
3. Use findIndex( ) to find the index of that fruit.*/

// 1. Create an array of favorite foods
let favoriteFood = ["biriyani", "fish", "chicken", "mutton", "idly", "smoothie"];

// 2. Use find() to locate the first food with more than 4 letters
let longFood = favoriteFood.find(food => food.length > 4);

// 3. Use findIndex() to find the index of that food
let longFoodIndex = favoriteFood.findIndex(food => food.length > 4);

console.log("First food with more than 4 letters:", longFood); 
console.log("Index of that food:", longFoodIndex);              