const express = require("express");

const mysql = require("mysql2");

const cors = require("cors");

const bodyParser = require("body-parser");

const app = express();

const db = mysql.createConnection({

host:"localhost",

user:"root",

password:"root123",

database:"jewellerydb"

});

db.connect((err)=>{

if(err){

console.log(err);

}

else{

console.log("MySQL Connected");

}

});

app.use(cors());

app.use(bodyParser.json());

app.get("/",(req,res)=>{

res.send("RoyalJewels Backend Running");

});

app.get("/products",(req,res)=>{

const sql = "SELECT * FROM products";

db.query(sql,(err,result)=>{

if(err){

console.log(err);

}

else{

res.send(result);

}

});

});

app.listen(5000,()=>{

console.log("Server Running on Port 5000");

});