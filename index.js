function sayHello() {
    console.log("Hello World");
}
sayHello();

function welcome(name) {
    console.log("Welcome " + name);
}
welcome("Makendra");

function add(a, b) {
    return a + b;
}
console.log(add(5, 3));

function checkEvenOdd(num) {
    if (num % 2 === 0) {
        console.log("Even");
    } else {
        console.log("Odd");
    }
}
checkEvenOdd(7);

function square(num) {
    return num * num;
}
console.log(square(4));

function largest(a, b, c) {
    return Math.max(a, b, c);
}
console.log(largest(5, 10, 8));

function showAge(age = 18) {
    console.log("Age is " + age);
}
showAge();

function fullName(first, last) {
    return first + " " + last;
}
console.log(fullName("Makendra", "Sabari"));

function multiply(a, b, c) {
    return a * b * c;
}
console.log(multiply(2, 3, 4));

function demo() {
    var a = 10;
    let b = 20;
    const c = 30;

    console.log(a, b, c);
}
demo();

function outer() {
    function inner() {
        console.log("Inner function");
    }
    inner();
}
outer();

let message = "Hello";
function showMessage() {
    console.log(message);
}
showMessage();

{
    let x = 10;
}
// console.log(x); // Error

console.log(a);
var a = 10;
let e = 20;

let greet1 = function () {
    console.log("Hello");
};
greet1 ();

let greet3 = () => {
    console.log("Hello");
};
greet3();

const add1 = (a, e) => a + e;
console.log(add1(3, 5));

const sayHi = function () {
    console.log("Hi");
};
sayHi();

const obj = {
    name: "JS",
    normal: function () {
        console.log(this.name);
    },
    arrow: () => {
        console.log(this.name);
    }
};
obj.normal();
obj.arrow();

(function () {
    console.log("Executed immediately");
})();

function greet4(callback) {
    callback();
}
greet4(function () {
    console.log("Hello from callback");
});

function add(a, b) { return a + b }
function sub(a, b) { return a - b }
function mul(a, b) { return a * b }

function calculator(a, b, operation) {
    console.log(operation(a, b));
}
calculator(5, 3, add);

function message1(name, callback) {
    console.log("Hello " + name);
    callback();
}
message1("Makendra", function () {
    console.log("Welcome to JS");
});   

function delay(callback) {
    setTimeout(callback, 2000);
}
delay(function () {
    console.log("Executed after 2 seconds");
});

function customMap(arr, callback) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        result.push(callback(arr[i]));
    }
    return result;
}
console.log(customMap([1, 2, 3], x => x * 2));

function add(a) {
    return function (b) {
        return function (c) {
            return a + b + c;
        }
    }
}
console.log(add(2)(3)(4));

const multiply1 = a => b => c => a * b * c;
console.log(multiply1(2)(3)(4));

const greet5 = a => b => c => {
    console.log(a + " " + b + " " + c);
};
greet5("Hello")("John")("Good Morning");

function* messages() {
    yield "Hello";
    yield "Welcome";
    yield "JavaScript";
}
const gen = messages();
console.log(gen.next().value);

function* numbers() {
    yield 1;
    yield 2;
    yield 3;
}
for (let n of numbers()) {
    console.log(n);
}

function* infinite() {
    let i = 1;
    while (true) {
        yield i++;
    }
}
const gen1 = infinite();
console.log(gen.next().value);

let a3 = [1, 2];
let b1 = [3, 4];
let c = [...a3, ...b1];
console.log(c);

let person = {
    name: "John",
    age: 25
};
let newPerson = { ...person, age: 30 };
console.log(newPerson);

let a6 = [1, 2];
let b5 = [3, 4];
let result = [...a6, ...b5, 5, 6];
console.log(result);

function sum(...numbers) {
    let total = 0;
    for (let n of numbers) {
        total += n;
    }
    return total;
}
console.log(sum(1, 2, 3, 4));

function show(a7, b7, ...rest) {
    console.log(rest);
}
show(1, 2, 3, 4, 5);

function max(...nums) {
    return Math.max(...nums);
}
console.log(max(3, 7, 1, 9))

let day = 3;
switch (day) {
    case 1: console.log("Monday"); break;
    case 2: console.log("Tuesday"); break;
    case 3: console.log("Wednesday"); break;
    case 4: console.log("Thursday"); break;
    case 5: console.log("Friday"); break;
    case 6: console.log("Saturday"); break;
    case 7: console.log("Sunday"); break;
}

let a4 = 10;
let d = 5;
let op = "+";
switch (op) {
    case "+": console.log(a4 + d); break;
    case "-": console.log(a4 - d); break;
    case "*": console.log(a4 * d); break;
    case "/": console.log(a4 / d); break;
}

let marks = 82;
if (marks >= 90) {
    console.log("A");
} else if (marks >= 75) {
    console.log("B");
} else if (marks >= 50) {
    console.log("C");
} else {
    console.log("Fail");
}