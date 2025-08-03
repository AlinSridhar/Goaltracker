import { useState } from 'react'
import axios from 'axios';
import { useNavigate,Link } from 'react-router-dom';
import './login.css';
import Register from '../Register/Register';
function Login()
{
    const [loginData,setloginData]=useState({
        'username':'',
        'password':''
    });
    const navigate = useNavigate();
    const handleLogin = async(e) => {
        e.preventDefault();
        try{
            console.log("Received login body:"+ loginData);
            const res= await axios.post('${process.env.REACT_APP_API_BASE_URL}/login',loginData);
            const user = res.data.user;
            localStorage.setItem('user',JSON.stringify(user));
            navigate('/dashboard');
        }
        catch(err){
            console.log(err);
            alert("error: " + (err.response?.data?.error || err.response?.data?.message));
        }
        
    }
    return(
        <div className='login'>
            <div className="container">
                <h2 className='login-head'>LOGIN</h2>
                <input type='text' className='user' placeholder='USERNAME' onChange={(e) => {setloginData({...loginData,username:(e.target.value)})}}></input>
                <input type='password' className='pass' placeholder='PASSWORD' onChange={(e) => {setloginData({...loginData,password:(e.target.value)})}}></input>
                <span className='not-reg'><Link to="/Register">Click to register</Link></span>
                <button className='subbtn' onClick={handleLogin}>LOGIN</button>
            </div>
        </div>
    )
}
export default Login