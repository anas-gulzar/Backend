function personMaker(name, age){
    const person = {
        name : name,
        age : age,
        talk(){
            console.log(`hi, iam ${this.name}`);
        }
    }
    return person;
}