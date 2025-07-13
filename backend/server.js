const express=require('express')
const app=express()
const cors= require('cors')
const db= require('./config/db')
const registerRoute = require('./routes/register');
const loginRoute = require('./routes/login')
const bookRoutes = require("./routes/bookRoutes");
const displayBookRoutes = require("./routes/displayBookRoutes");
const exchangeRoutes = require('./routes/exchangeRoutes');
const exchangelistroutes= require('./routes/exchangelistroutes');
const cron=require('./cronJob')
const verificationCode = require('./routes/verificationRoutes');
app.use(cors());
app.use(express.json());
//app.use(bodyParser.urlencoded({ extended: true }));
app.use("/displaybook", displayBookRoutes);
app.use('/register', registerRoute);
app.use('/login',loginRoute);
app.use("/addbook", bookRoutes);
app.use('/exchangebooks', exchangeRoutes);
app.use('/exchangebooks_requests', exchangelistroutes);
app.use('/exchangebooks/send-email',exchangeRoutes);
app.use('/verification', verificationCode);
cron(); 
const port = 3307
app.listen(port,()=>{console.log(`Listening on port ${port}`);});