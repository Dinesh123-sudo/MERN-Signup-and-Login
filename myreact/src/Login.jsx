import './App.css'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

function Login(){
       const[email,setEmail]=useState()
       const[password,setPassword]=useState()
       const navigate=useNavigate()
           const handlesubmit=(e)=>{
               e.preventDefault()
       
               axios.post('http://localhost:3001/login',{email,password})
               .then(res=>{console.log(res)
                  
               if(res.data==='success'){
                navigate('/login')
               }
               })
               .catch(err=>console.log(err))
           }
    return(
        <div className="container">
           <form action="" onSubmit={(e)=>handlesubmit(e)}>
            <div className="common">
                <label>Email</label>
                <input type="text"
                 onChange={(e)=>setEmail(e.target.value)} placeholder='Enter an email' name="email" />
            </div>
           <div className="common">
                <label>password</label>
                <input type="text"
                 onChange={(e)=>setPassword(e.target.value)} placeholder='Enter an email' name="pass" />
            </div>
            <button type="submit">Login</button>
           </form>
        </div>
    )
}

export default Login