const {faker} = require('@faker-js/faker');
const mysql = require('mysql2');


const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'company',
    password: 'ilma@123'
});

try{
    connection.query('SHOW TABLES', (err, result) =>{
    if(err){ 
        console.error(err);
    };
    console.log(result);
    });
}catch(err){
    console.log(err);
}

connection.end();


let createRandomUser = () => {
    return {
        id : faker.string.uuid(),
        username : faker.internet.username(),
        email : faker.internet.email(),
        password : faker.internet.password(),
    };
};

console.log(createRandomUser());
