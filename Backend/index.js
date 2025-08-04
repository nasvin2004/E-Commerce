  require('dotenv').config();
  const express = require('express');
  const app = express(); 
  const cors = require('cors');
  const sequelize = require('./config/db');
  const port = process.env.PORT;
  const userRoutes = require('./routes/user');
  const categoryRoutes = require('./routes/category')
  const productRoutes = require('./routes/product')
  const indexProductsRoute = require("./routes/indexPro");
   
  app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true 
}));


  app.use(express.json());
  app.use('/auth', userRoutes);
  app.use('/category',categoryRoutes);
  app.use('/product',productRoutes);
  app.use("/elastic", indexProductsRoute);

  sequelize.sync().then(() => {
    console.log('DB synced');
    app.listen(port, () => console.log(`Server running on port :${port}`));
  }).catch(err => {
    console.error('DB connection error:', err);
  });
