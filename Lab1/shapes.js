/*
dimention is:
  - radius for the circle
  - width or length for the square
  - length of the rectangle 
*/

class Shape {
  constructor(dimension) {
    this.dimension = dimension;
  }
  toString() {
    return `The area is:\t\t\t\t ${this.calcArea()} \nAnd the perimeter is:\t\t ${this.calcPerimeter()}`;
  }
}

export class Circle extends Shape {
  constructor(radius) {
    super(radius);
  }
  calcArea() {
    return (Math.PI * Math.pow(this.dimension, 2)).toFixed(2);
  }
  calcPerimeter() {
    return (2 * Math.PI * this.dimension).toFixed(2);
  }
}

export class Square extends Shape {
  constructor(length) {
    super(length);
  }
  calcArea() {
    return Math.pow(this.dimension, 2);
  }
  calcPerimeter() {
    return 4 * this.dimension;
  }
}

export class Rectangle extends Shape {
  constructor(length, width) {
    super(length);
    this.width = width;
  }
  calcArea() {
    return this.dimension * this.width;
  }
  calcPerimeter() {
    return 2 * (this.dimension + this.width);
  }
}
