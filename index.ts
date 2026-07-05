
// //1.1
// class Car {
//   model: string;
//   year: number;
//   color: string;
//   constructor(model: string, year: number) {
//     this.model = model;
//     this.year = year;
//     this.color = "white";
//   }

//   changeColor(newColor: string): void {
//     this.color = newColor;
//   }

//   displayInfo(): void {
//      console.log(`Model: ${this.model}`);
//     console.log(`Year: ${this.year}`);
//     console.log(`Color: ${this.color}`);
//   }
// } ;

// const car1 = new Car("Toyota", 2020);
// car1.displayInfo();
// car1.changeColor("red");
// car1.displayInfo();

// //1.2
// class Student {
//   firstName: string;
//   lastName:string;
//   grade:string;
//   constructor(firstName:string, lastName:string, grade:string){
//     this.firstName = firstName,
//     this.lastName = lastName,
//     this.grade = grade
//   }
//    changeGrade(newGrade:string):void {
//     this.grade = newGrade
//    }
//      getFullName(): string {
//     return `${this.firstName} ${this.lastName}`;
//   }
//   }

//   const student1 = new Student("Azizbek", "Davlatyorov", "10");
//   console.log("Full name :", student1.getFullName());
//   student1.changeGrade("11")
//   console.log("New Grade:", student1.grade);

// //2.1
// class BankAccount{
//   private balance:number
//   constructor(balance:number){
//     this.balance = balance
//   }
//   deposit(amount:number): void{
//     this.balance += amount
//     console.log(`Deposit: ${amount}`);
//   }
//   withDraw(amount:number):void{
//     if(amount > this.balance){
//       console.log("Insufficient balance");
//       return
//     }else{
//       this.balance -= amount
//       console.log(`withDraw: ${amount}`);
//     }
//   }
//   showBalance():void{
//     console.log(`Current balance: ${this.balance}`);
//   }
// }
// const account = new BankAccount(1000);
// account.showBalance();
// account.withDraw(500);
// account.showBalance();
// account.withDraw(700);
// account.showBalance(); 

// //2.2
// class UserAccount{
//   public username:string
//   private password:string
//   constructor(username:string, password:string){
//     this.username = username,
//     this.password = password
//   }
//   public changePassword(newPassword:string): void{
//     this.password = newPassword;
//     console.log("password changed succesfully");
//   }
//   protected checkAccountStatus():boolean {
//     return this.password.length >= 8
//   } 
//   public showStatus():void {
//     if(this.checkAccountStatus()){
//       console.log("Account is active ");
//     }else{
//       console.log("Account is inactive");
//     }
//   }
// }
// const user = new UserAccount("azizbek", "12345678");

// console.log(user.username);

// user.changePassword("newPassword123");

// user.showStatus();

// //3.1
// class Animal {
//   name:string
//   age:number
//   constructor(name:string, age:number){
//     this.name = name
//     this.age = age
//   }
//   speak():void{}
// }

// class Dog implements Animal{
//   name:string
//   age:number
//   constructor(name:string, age:number){
//     this.name = name,
//     this.age = age
//   }
//   speak():void{
//     console.log(`${this.name} says: Wov wov`);
//   }
// }

// class Cat implements Animal {
//   name:string
//   age: number
//   constructor(name:string, age:number){
//     this.name = name,
//     this.age = age
//   }
//   speak():void {
//     console.log(`${this.name} says: Meow`);
//   }
// }
// const dog = new Dog("Rex", 3);
// const cat = new Cat("Mimi", 2);

// dog.speak();
// cat.speak();


// //3.2
// interface RentalItem{
//   id:number
//   name:string
//   pricePerDay:number

//   rentItem():void;
//   returnItem():void;
// }
// class CarRental implements RentalItem{
//   id:number
//   name:string
//   pricePerDay: number;
//   constructor(id:number, name:string, pricePerDay:number){
//     this.id = id,
//     this.name = name,
//     this.pricePerDay = pricePerDay
//   }
//   rentItem(): void {
//     console.log(`${this.name} has been rented.`);
//   }
//   returnItem():void{
//     console.log(`${this.name} has been returned.`);
//   }
// }

// class HouseRental implements RentalItem{
//   id:number
//   name:string
//   pricePerDay: number;
//   constructor(id:number, name:string, pricePerDay:number){
//     this.id = id,
//     this.name = name,
//     this.pricePerDay = pricePerDay
//   }
//   rentItem(): void {
//     console.log(`${this.name} has been rented.`);
//   }
//   returnItem():void{
//     console.log(`${this.name} has been returned.`);
//   }
// }
// const car = new CarRental(1, "BMW M5", 250);
// const house = new HouseRental(2, "Luxury Villa", 500);

// car.rentItem();
// car.returnItem();

// house.rentItem();
// house.returnItem();
// //4.1
// abstract class Calculator{
//   abstract add(a:number, b:number):number;
//   abstract subtract(a:number, b:number):number
//   abstract multiply(a:number, b:number):number
// }
// class simpleCalc extends Calculator {
//   add(a:number, b:number):number{
//     return a + b;
//   }
//   subtract(a:number, b:number):number{
//     return a - b
//   }
//    multiply(a: number, b: number): number {
//     return a * b;
//   }
// }
// const calc = new simpleCalc();

// console.log("Add:", calc.add(10, 5));
// console.log("Subtract:", calc.subtract(10, 5));
// console.log("Multiply:", calc.multiply(10, 5));

// //4.2
// abstract class Shape {
//   abstract getArea():number;
//   abstract getPerimeter():number;
// }

// class Circle extends Shape {
//   private radius: number;

//   constructor(radius: number) {
//     super();
//     this.radius = radius;
//   }

//   getArea(): number {
//     return Math.PI * this.radius ** 2;
//   }

//   getPerimeter(): number {
//     return 2 * Math.PI * this.radius;
//   }
// }

// class Rectangle extends Shape{
//   private width: number;
//   private height: number;
//   constructor( width : number, height: number) {
//     super();
//   }
//   getArea(): number {
//     return this.width * this.height;
//   }
//   getPerimeter(): number {
//     return 2 * (this.width + this.height);
//   }
// }
// //5.1
// class Counter {
//   static count: number = 0;

//   constructor() {
//     Counter.count++;
//   }

//   static showCount(): void {
//     console.log(`Objects created: ${Counter.count}`);
//   }
// }

// const c1 = new Counter();
// const c2 = new Counter();
// const c3 = new Counter();

// Counter.showCount();

// //5.2
// class Logger {
//   private static instance: Logger;

//   private logs: string[] = [];

//   private constructor() {}

//   static getInstance(): Logger {
//     if (!Logger.instance) {
//       Logger.instance = new Logger();
//     }

//     return Logger.instance;
//   }

//   addLog(message: string): void {
//     this.logs.push(message);
//   }

//   showLogs(): void {
//     console.log(this.logs);
//   }
// }

// const logger1 = Logger.getInstance();
// logger1.addLog("User logged in");

// const logger2 = Logger.getInstance();
// logger2.addLog("User updated profile");

// logger1.showLogs();

// console.log(logger1 === logger2);

//2- topshiriq 1
// interface ATMOperations {
//   deposit(amount: number): void;
//   withdraw(amount: number): void;
//   checkBalance(): void;
// }
// abstract class Account implements ATMOperations {
//   constructor(
//     public accountNumber: number,
//     public holderName: string,
//     protected balance: number
//   ) {}

//   deposit(amount: number): void {
//     this.balance += amount;
//     console.log(`${amount} deposited.`);
//   }

//   withdraw(amount: number): void {
//     if (amount > this.balance) {
//       console.log("Insufficient balance!");
//       return;
//     }

//     this.balance -= amount;
//     console.log(`${amount} withdrawn.`);
//   }

//   checkBalance(): void {
//     console.log(`Balance: ${this.balance}`);
//   }
// }
// class AdminAccount extends Account {
//   addUser(name: string): void {
//     console.log(`${name} added successfully.`);
//   }

//   closeAccount(accountNumber: number): void {
//     console.log(`Account ${accountNumber} closed.`);
//   }
// }
// class CustomerAccount extends Account {
//   manageAccount(): void {
//     console.log(`${this.holderName} is managing own account.`);
//   }
// }
// const admin = new AdminAccount(1, "Admin", 10000);

// admin.deposit(5000);
// admin.withdraw(3000);
// admin.checkBalance();
// admin.addUser("Azizbek");

// const customer = new CustomerAccount(101, "Ali", 2000);

// customer.deposit(1000);
// customer.withdraw(500);
// customer.checkBalance();
// customer.manageAccount();

//2.2
// class Product {
//   constructor(
//     public name: string,
//     public price: number,
//     public category: string
//   ) {}
// }
// class DiscountedProduct extends Product {
//   calculateDiscount(percent: number): number {
//     return this.price - (this.price * percent) / 100;
//   }
// }
// const phone = new DiscountedProduct(
//   "iPhone 16",
//   1200,
//   "Electronics"
// );

// console.log(phone.calculateDiscount(20));.

//2.3
// abstract class Character {
//   constructor(public name: string) {}

//   abstract attack(): void;

//   abstract defend(): void;
// }
// class Warrior extends Character {
//   attack(): void {
//     console.log(`${this.name} attacks with a sword.`);
//   }

//   defend(): void {
//     console.log(`${this.name} blocks with a shield.`);
//   }
// }
// class Mage extends Character {
//   attack(): void {
//     console.log(`${this.name} casts a fireball.`);
//   }

//   defend(): void {
//     console.log(`${this.name} creates a magic shield.`);
//   }
// }
// const warrior = new Warrior("Leon");

// const mage = new Mage("Merlin");

// warrior.attack();
// warrior.defend();

// mage.attack();
// mage.defend();