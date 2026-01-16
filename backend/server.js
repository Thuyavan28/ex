require('dotenv').config();
const express = require('express')
const cors = require('cors');  
const path=require('path')
const app=express();
const connectDB=require("./config/dbb")
const authRoutes=require("./routes/authRoutes")
const dashboardRoutes=require("./routes/dashboardRoutes")
const incomeRoutes=require('./routes/incomeRoutes')
const expenseRoutes=require("./routes/expenseRoutes")


app.use(
    cors({
        origin:process.env.CLIENT_URL || '*',
        methods:["GET","POST","PUT","DELETE"],
        allowedHeader:["Content-Type","Authorization"],
    })
)

app.use(express.json());
app.use("/api/v1/auth",authRoutes);
app.use("/api/v1/dashboard", dashboardRoutes);

app.use("/api/v1/income",incomeRoutes)
app.use("/api/v1/expense",expenseRoutes)


app.use("/uploads", express.static(path.join(__dirname, "uploads")));

connectDB();
const PORT = process.env.PORT||5000;

app.listen(PORT,()=>{
    console.log(`server is listening ${PORT}`)
})
