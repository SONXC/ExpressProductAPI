const express = require('express');
const mongoose = require('mongoose');
const Product = require('./models/product.model');
const productRoute = require('./routes/product.route');

const app = express();

//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//routes
app.use('/api/products', productRoute); //corrected


app.get('/', (req, res) => {
  res.send('Hello, World! Welcome to my server. Node Api');
});

app.get('/', (req, res) => {
  res.send("2 + 2 = 4")
});

mongoose.connect("mongodb+srv://Joshua:josh2009stickz@backenddp.ewa54lr.mongodb.net/Node-API?appName=BackendDP")
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(5001, () => {
      console.log('Server listening on port 5001');
    });
  })
  .catch((error) => {
    console.error("Error connecting to MongoDB:", error);
  });