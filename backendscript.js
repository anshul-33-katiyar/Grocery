// const express = require('express');
// const cors = require('cors');

// const app = express();
// const PORT = process.env.PORT || 3000;
// app.use(cors());
// app.use(express.json());

// const products = [
//     {id:1,name:" Fresh Vgetables",description:"Farm fresh vegetables",image:" https://media.istockphoto.com/id/1203599923/photo/food-background-with-assortment-of-fresh-organic-vegetables.jpg?s=612x612&w=0&k=20&c=DZy1JMfUBkllwiq1Fm_LXtxA4DMDnExuF40jD8u9Z0Q="},

//     {id:2,name:"Fresh Fruits",description:"Assorted fresh fruits" ,image:" https://t4.ftcdn.net/jpg/00/65/70/65/240_F_65706597_uNm2SwlPIuNUDuMwo6stBd81e25Y8K8s.jpg"},

//     {id:3,name:"Dairy Products",description:"Organic dairy products",image:"https://m.media-amazon.com/images/I/61jL2G6g9-L._SX679_.jpg"},
//     {id:4,name:"Snacks",description:"Tasty and healthy snacks" ,image:"https://m.media-amazon.com/images/I/61jL2G6g9-L._SX679_.jpg"},
//     {id:5,name:"Bakery Items",description:"Freshly baked goods" ,image:"https://m.media-amazon.com/images/I/61jL2G6g9-L._SX679_.jpg"},
//     // {id:6,name:"Bevererages",description:"Refreshing drinks",price:120,image:"https://m.media-amazon.com/images/I/61jL2G6g9-L._SX679_.jpg"},
    

// ]
// // API Route to get all products
// app.listen(PORT,()=>{
//     console.log(`Server is running on http://localhost:${PORT}`);
// });
 


// const http = require('http');
// const hostname = 'localost';
// const port = 3000;


// const server = http.createServer((req, res) => {
//     res.statusCode= 200;
//     res.setHeader('content-type','text/plain');
//     res.end('Welcome to Grocery Store');
// });

// server.listen(port,hostname,()=>{
//     console.log(`Server is running at http://${hostname}:${port}`);
// });










// ---------------------------------------------------------------------------------




const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Product List
const products = [
  {
    id: 1,
    name: "Fresh Vegetables",
    description: "Farm fresh vegetables",
    image: "https://media.istockphoto.com/id/1203599923/photo/food-background-with-assortment-of-fresh-organic-vegetables.jpg?s=612x612&w=0&k=20&c=DZy1JMfUBkllwiq1Fm_LXtxA4DMDnExuF40jD8u9Z0Q="
  },
  {
    id: 2,
    name: "Fresh Fruits",
    description: "Assorted fresh fruits",
    image: "https://t4.ftcdn.net/jpg/00/65/70/65/240_F_65706597_uNm2SwlPIuNUDuMwo6stBd81e25Y8K8s.jpg"
  },
  {
    id: 3,
    name: "Dairy Products",
    description: "Organic dairy products",
    image: "https://m.media-amazon.com/images/I/61jL2G6g9-L._SX679_.jpg"
  },
  {
    id: 4,
    name: "Snacks",
    description: "Tasty and healthy snacks",
    image: "https://m.media-amazon.com/images/I/61jL2G6g9-L._SX679_.jpg"
  },
  {
    id: 5,
    name: "Bakery Items",
    description: "Freshly baked goods",
    image: "https://m.media-amazon.com/images/I/61jL2G6g9-L._SX679_.jpg"
  }
];


// API Route: Get all products
app.get('/products', (req, res) => {
  res.json(products);
});

// Root route
app.get('/', (req, res) => {
  res.send('Welcome to Grocery Store API');
});

// Start Express Server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
