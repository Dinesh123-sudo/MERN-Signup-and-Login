
import { useState } from 'react'
import './App.css'
import { Link,useNavigate } from 'react-router-dom'
import axios from 'axios';

function Signup(){
    
    const[name,setName]=useState()
    const[email,setEmail]=useState()
    const[password,setPassword]=useState()
    const navigate=useNavigate()
    const handlesubmit=(e)=>{
        e.preventDefault()

        axios.post('http://localhost:3001/registers',{name,email,password})
        .then(res=>{console.log(res)
            navigate('/login')
        })
        .catch(err=>console.log(err))
    }
    return(
        <div className="container">

            <form action="" className="signup" onSubmit={(e)=>handlesubmit(e)}>
               <h2>Register</h2> 
              <div className='outer'>
               <div className='common'>
                <label>Name</label>
                <input type="text"
                onChange={(e)=>setName(e.target.value)}
                 placeholder='Enter an Name' name="name" />
                </div>
                <div className='common'>
                <label>Email</label>
                <input type="text"
                 onChange={(e)=>setEmail(e.target.value)} placeholder='Enter an email' name="email" />
                </div>
                <div className='common'>
                <label>Password</label>
                <input type="text" 
                 onChange={(e)=>setPassword(e.target.value)}
                placeholder='Enter an passwird'name="password" />
                </div>
                <button className='root' type='submit'>Register</button>
                <p>If you have account</p>
                <Link to='/login' className='login'>login</Link>    
             </div>
            </form>

        </div>
    )
}

export default Signup