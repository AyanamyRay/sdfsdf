// Задание 1
console.log("задание 1 ---------")
class  Animal{
    constructor(name, age){
        this.name = name;
        this.age = age;

    }
    eat(){
        console.log(`${this.name} поглащает корм `)
    }
    sleep(){
        console.log(`${this.name} спит`)
    }
    makeSound(){
        console.log(`Bebebe`)
    }
}




// задание 2
console.log("задание 2 ---------")

class Vehicle{
    constructor( brand, model, year){
        this.brand = brand;
        this.model = model;
        this.year = year;
    }
    displayInfo(){
        console.log(`${this.brand}  , ${this.model} , ${this.year}`)
    }
}

class Car extends Vehicle{
    constructor(brand, model, year, doors){
        super(brand, model, year);
        this.doors = doors;
    }
    displayInfo(){
       super.displayInfo();
       console.log(this.doors)
    }
}

const Bebecar = new Car('Toyota', 'Camry', 2050 , 4)
Bebecar.displayInfo()

// Задание 3
console.log("задание 3 ---------")
class Person{
    constructor(name,age){
        this.name = name;
        this.age = age;
    }
    greet(){
        console.log(`Хелое епт`)
    }
}

class Student extends Person{
    constructor(name,age,course){
        super(name,age)
        this.course = course;
    }
    greet(){
         console.log(this.name)
        super.greet();
    }
}
class Teacher extends Person{
    constructor(name,age,subject){
        super(name,age)
        this.subject = subject
    }
    greet(){
         console.log(this.name)
        super.greet();
    }
}

const tudent = new Student("Никита", 19, 3)
tudent.greet()

const boo = new Teacher("Миша", 23, "Копрология")
boo.greet()

// Задание 4
console.log("задание 4 ---------")

console.log(tudent instanceof Student); 
console.log(tudent instanceof Person); 

// Задание 5
console.log("задание 5 ---------")

class Mammal extends Animal{
        makeSound(){
        console.log(`Lalala`)
    }
}

class Dog extends Mammal{
    constructor(name, age, breed){
    super(name, age);
    this.breed = breed;
 }
    eat(){
        console.log(`${this.name} ест`)
    }
     bark(){
        console.log(`${this.name} Гав-гав!`)
     }
         makeSound(){
        console.log(`Bububu`)
    }
}
const haks = new Dog("Haks", 4, "Корги")
haks.eat()
haks.bark()
haks.sleep()