import { useState } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './login.css'
function Login()
{
    const [loginData,setloginData]=useState({
        'username':'',
        'password':''
    });
    const navigate = useNavigate();
    const handleLogin = async() => {
        try{
            const res= await axios.post('httlp://localhost:2000/register');
            const user = res.data.user;
            localStorage.setItem('user',JSON.stringify(user));
            navigate('/dashboard');
        }
        catch(err){
            alert(err.response?.data?.error);
        }
        
    }
    return(
        <div className='login'>
            <div className="container">
                <h2 className='login-head'>LOGIN</h2>
                <input type='text' className='user' placeholder='USERNAME' onChange={(e) => {setloginData(...loginData,username=(e.target.value))}}></input>
                <input type='password' className='pass' placeholder='PASSWORD' onChange={(e) => {setloginData(...loginData,password=(e.target.value))}}></input>
                <span className='not-reg'>Click to register</span>
                <button className='subbtn' onClick={handleLogin}>LOGIN</button>
            </div>
        </div>
    )
}
export default Login