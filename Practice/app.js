
const express=require('express')
const mongoose=require('mongoose')
const cors=require('cors')
const employeeModel=require('./models/employeeModel.js')
const app=express()
app.use(cors())
app.use(express.json())

mongoose.connect('mongodb://127.0.0.1:27017/employee')

app.post('/registers',(req,res)=>{
   // const{name,email,password}=req.body;
   console.log(req.body)
   employeeModel.create(req.body)
   .then(employee=>res.json(employee))
   .catch(err=>res.json(err)) 
})

app.post('/login',(req,res)=>{
    const{email,password}=req.body
    employeeModel.findOne({email:email})
    .then(user=>{
        if(user){
            if(user.password===password){
                res.json('success')
            }
            else{
                res.json('very wrong bro')
            }
        }
        else{
            res.json('no record bro')
        }
    })
})

app.listen(3001,()=>{
    console.log("Server is Running");
    
})