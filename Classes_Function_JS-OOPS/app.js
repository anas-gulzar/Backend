class Person{
    constructor(name, age){
    this.name = name,
    this.age = age
    }
    talk(){
        console.log(`hi, iam ${this.name}`)
    }
}

let p1 = new Person("Anas", 19);