function Person(name, age){
    this.name = name,
    this.age = age
};

Person.prototype.talk = function () {
    console.log(`hi, iam ${this.name}`);
};

let p1 = new Person("anas", 19);