// function Animal(name) {
//     this.name = name;
// }
// Animal.prototype.speak = function () {
//     console.log(`${this.name} makes a sound.`);
// };

// // Child constructor function
// function Dog(name) {
//     Animal.call(this, name); // Inherit properties
// }

// // Inherit methods from Animal
// Dog.prototype = Object.create(Animal.prototype);
// Dog.prototype.constructor = Dog;

// // Adding a new method to Dog
// Dog.prototype.bark = function () {
//     console.log(`${this.name} barks: Woof!`);
// };

// // Creating an instance
// const myDog = new Dog("Buddy");

// myDog.speak();
// myDog.bark();

// spread operator
// let a=[1,2,3]
// let b=[...a,4,5]
// for(let i of b){
//     console.log(i);
// }

// promises
// const fetch = () => {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => resolve("Data fetched"), 2000);
//     });
// };

// fetch().then(data => console.log(data));

// Rest parameter
// function fun(...args){
//     let sum=0;
//     for(let i of args){
//         sum+=i;
//     }
//     return sum;
// }
// console.log(fun(1,2));
// console.log(fun(1,2,3));

// Destructing Array
// let a=[1,2,3]
// let [b,c]=a;
// console.log(b);
// console.log(c);

// Destructing object
// const obj={
//     name:"Nishant",
//     roll:21,
// }
// let {name,roll}=obj;
// console.log(`name is ${name} and roll no. is ${roll}`);

// const obj = { name: 'Shinaya', address: { city: 'Dehradun', zip: '248002' } };
// const { name, address: { city, zip } } = obj;
// console.log(name);
// console.log(city);
// console.log(zip);

// const obj = { name: 'Raj', age: 25, country: 'India', profession: 'Engineer' };
// const { name, age, ...more } = obj;
// console.log(name);
// console.log(age);
// console.log(more);

// const poem = `Roses are red,
// Violets are blue,
// JavaScript is awesome,
// And so are you!`;
// console.log(poem);

// Promise.all([
//     Promise.resolve("Task 1 completed"),
//     Promise.resolve("Task 2 completed"),
//     Promise.reject("Task 3 failed")
// ])
//     .then((results) => console.log(results))
//     .catch((error) => console.error(error));

// let p=new Promise((resolve,reject)=>{
//     resolve("Promised is resolved");
//     reject("Promised is rejected");
// });
// p.then((message)=>console.log(message))
// p.catch((message)=>console.log(message))

// Promise.race([
//     new Promise((resolve) =>
//         setTimeout(() =>
//             resolve("Task 1 finished"), 1000)),
//     new Promise((resolve) =>
//         setTimeout(() =>
//             resolve("Task 2 finished"), 500)),
// ]).then((result) =>
//     console.log(result));

// Promise.any([
//   Promise.reject("Task 1 failed"),
//   Promise.resolve("Task 2 completed"),
//   Promise.resolve("Task 3 completed"),
// ])
//   .then((result) => console.log(result))
//   .catch((error) => console.error(error));

// Promise.resolve(5)
//     .then((value) => value * 2) // Multiplies by 2
//     .then((value) => value + 3) // Adds 3
//     .then((finalValue) => console.log(finalValue)); // Logs: 13

// Promise.allSettled([
//     Promise.resolve("Task 1 done"),
//     Promise.reject("Task 2 failed"),
//     Promise.resolve("Task 3 done")
// ])
//     .then((results) => console.log(results));

// async function fetchData() {
//   let i = 1;
//   while (i < 8) {
//     const response = await fetch(
//       `https://jsonplaceholder.typicode.com/posts/${i}`
//     );
//     const data = await response.json();
//     console.log(data.title);
//     i++;
//   }
// }

// fetchData();

// const getData = async () => {
//     let data = "Hello World";
//     return data;
// }

// getData().then(data => console.log(data));

// const getData = async () => {
//     let y = await "Hello World";
//     console.log(y);
// }

// console.log(1);
// getData();
// console.log(2);

// async function fetchData() {
//   try {
//     let response = await fetch('https://jsonplaceholder.typicode.com/posts');
//     let data = await response.json();
//     console.log("Data");
//     console.log(data[0]);
//   } catch (error) {
//     console.error('Error fetching data:', error);
//   }
// }
// fetchData();
// fetch('https://fakestoreapi.com/products/1')
//     .then(response => response.json())
//     .then(data => console.log(data))
//     .catch(error => console.error('Error:', error));

// fetch('https://fakestoreapi.com/products/1')
//     .then(response => {
//         if (response.ok) {
//             return response.json(); 
//         } else {
//             throw new Error('Network response was not ok'); 
//         }
//     })
//     .then(data => console.log(data))
//     .catch(error => console.error('There was a problem with the fetch operation:', error));

// "use strict";
// function fun(){
//     let x=2;
//     console.log(x);
// }
// fun();

// "use strict";
// eval("var x = 10;");
// console.log(x);

// try {
//     const a = 10;
//     {
//         if (a === 10) {
//             throw Error("Error is caused due to throw statement");
//         }
//     }
//     console.log(a);
// } catch (error) {
//     console.log("The error found here is", error);
// } finally {
//     console.log("runs each and every time");
// }

// function A() {
//     B()
// }
// function B() {
//     C()
// }
// function C() {
//     throw new Error('Hello Error hai yahan pai')
// }
// try {
//     A()
// }
// catch (error) {
//     console.log(error.stack)
//     console.log(error.message)
//     console.log(error.name)
// }

// fetch('https://invalid.url')
//     .then(response => response.json())
//     .catch(error => {
//         console.error('Fetch failed:', error.message);
//     });

// async function f() {
//     try {
//         let response = await fetch('https://invalid.url');
//         let data = await response.json();
//         console.log(data);
//     } catch (error) {
//         console.error('Error fetching data:', error.message);
//     }
// }

// f();

// function test() {
//     let i=1;
//     while(i<8){
//         console.log(i);
//         i++;
//     }
// }
// test();

// function fun(){
//     let count=0;
//     return function fun1(){
//         count++;
//         return count;
//     }
// }
// let a=fun()
// console.log(a())
// console.log(a())
// console.log(a())

// const counter = (function () {
//     let count = 0;

//     return {
//         increment: function () {
//             count++;
//             console.log(count);
//         },
//         reset: function () {
//             count = 0;
//             console.log("Counter reset");
//         },
//         decrement: function(){
//             count--;
//             console.log(count);
//         }
//     };
// })();

// counter.increment(); 
// counter.increment(); 
// counter.reset();
// counter.increment();
// counter.decrement();

function createTimers(){
    for(let i=1;i<4;i++){
        setTimeout(()=>{
            console.log(`setTimeout ${i}`)
        },4000);
    }
}

createTimers();
console.log("apple");


