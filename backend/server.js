const express= require('express')
const bodyParser=require('body-parser')
const path = require('path')

const cors = require('cors');
const dbconnect=require('./database/database')

const productRoutes=require('./routes/productRoutes')
const userRoutes=require('./routes/userRoutes')
const orderRoutes=require('./routes/orderRoutes')

dbconnect;
const app=express();
app.use(cors());
app.use(bodyParser.json());


app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use(productRoutes)
app.use(userRoutes)
app.use(orderRoutes)



app.listen(6050,()=>{
    console.log('server is listining at 6050')
})