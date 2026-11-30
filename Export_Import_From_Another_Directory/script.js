let args = process.argv;

for(let i = 2; i < args.length; i++){
    console.log("hello to ", args[i]);
}

const math = require('./math.js');

console.log(`sum of 5 and 3 is ${math.sum(5, 3)}`);
console.log(`difference of 5 and 3 is ${math.sub(5, 3)}`);
console.log(`product of 2 and 3 is ${math.mul(2, 3)}`);
console.log(`value of PI is ${math.PI}`);


let info = require("./Fruits");
console.log(info[0].name);