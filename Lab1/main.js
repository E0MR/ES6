// ES6 lab Day 1

// 1) Swap the values of two variables using destructuring.

var x = 0;
var y = "Emr";
var [x, y] = [y, x];
console.log(x, y); // Emr 0

/*
2) Using rest parameter and spread operator return max value from any array.
  note: array length is not fixed return min and max value and display each of them separately after function call.
*/

function returnMinMax(arr) {
  let min = Math.min(...arr);
  let max = Math.max(...arr);
  return [min, max];
}

let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
let result = returnMinMax(arr);
console.log(...result); // 0 9

/*
3) Study new array api methods then create the following methods and apply 
it on this array 
  var fruits = ["apple", "strawberry", "banana", "orange", "mango"]
  a. test that every element in the given array is a string
  b. test that some of array elements starts with "a"
  c. generate new array filtered from the given array with only elements that starts with "b" or "s"
  d. generate new array each element of the new array contains a string declaring that you like the give fruit element
  e. use forEach to display all elements of the new array from previous point
*/

var fruits = ["apple", "strawberry", "banana", "orange", "mango"];

let isString = fruits.every((el) => typeof el == "string");
console.log(isString); // true

let startsWithA = fruits.find((el) => el[0] == "a");
console.log(startsWithA ? true : false); // true

let startsWithBorS = fruits.filter((el) => el[0] == "b" || el[0] == "s");
console.log(startsWithBorS); // ["strawberry", "banana"]

let favouriteFruits = fruits.map((el) => `I like ${el}`);
console.log(favouriteFruits); // ["I like apple", "I like strawberry", "I like banana", "I like orange", "I like mango"]

favouriteFruits.forEach((el) => console.log(el));
/*
I like apple
I like strawberry
I like banana
I like orange
I like mango
*/

/*
4) Using ES6 new Syntax & features:
  Write a script to create different shapes (rectangle, square, circle) make all of them inherits from shape class.
    a. each shape contains two functions to calculate its area and its perimeter. 
    b. Display the area and each object perimeter in your console by overriding toString().
    c. Make your classes in an external file and import them in a module to create objects.
*/

import * as Shape from "./shapes.js";

let circle = new Shape.Circle(5);
console.log(circle.toString());
/*
The area is:				     78.54 
And the perimeter is:		 31.42
*/

let square = new Shape.Square(5);
console.log(square.toString());
/*
The area is:				     25 
And the perimeter is:		 20
*/

let rectangle = new Shape.Rectangle(5, 10);
console.log(rectangle.toString());
/*
The area is:				     50 
And the perimeter is:		 30
*/
