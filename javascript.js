// class Person{
//      constructor(name="Nishant"){
//         this.name=name;
//      }
// }
// Person.prototype.talk=function() {
//     return "Talking";
// }
// // const obj=new Person();
// const obj=Object.create(Person.prototype);
// const obj1=new Person("Ravi");
// // console.log(Person.prototype);
// // console.log(obj.talk());
// console.log(obj1.__proto__);
// let s="apple";
// console.log(s.__proto__);

// class human{
//     constructor(name="Nishant"){
//         this.name=name
//     }
//     run(){
//         return "Runnnnning";
//     }
// }
// const obj=new human();
// console.log(obj.name);
// console.log(obj.prototype.run==obj.__proto__);

// const obj=Object.create(human);
// obj.age=21;
// console.log(obj.kind);
// console.log(obj.age);
// console.log(obj.prototype==obj.__proto__);

// Factory Function
// function factory(name){
//     return {
//         talk(){
//             return `Hello ${name}`;
//         }
//     };
// }
// const stu=factory("Nishant");
// console.log(stu.talk());

// constructor





