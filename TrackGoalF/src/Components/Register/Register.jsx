import { useState } from 'react';
import {useNavigate,Link} from 'react-router-dom'
import './register.css';
import axios from 'axios';
function Register()
{
    const [formData,setformData] = useState({
        username:'',
        password:'',
        name:'',
        age:'',
        email:''
    })
    const navigate = useNavigate(); 
    const handleSubmit = async() => {
        try{
            const res = await axios.post('${process.env.REACT_APP_API_BASE_URL}/register/',formData);
            navigate('/login')
        }
        catch(err){
           alert(err.response?.data?.error || err.message);
        }
    }
    return(
        <div className='register'>
            <div className="reg-container">
                <h2 className='reg-head'>REGISTER</h2>
                <input type='text' name='username' className='reg-user' placeholder='USERNAME' value={formData.username} onChange={(e)=>{setformData({...formData,username:(e.target.value)})}}></input>
                <input type='password' name='password' className='reg-pass' placeholder='PASSWORD' value={formData.password} onChange={(e) =>{setformData({...formData,password:(e.target.value)})}}></input>
                <input type='text' name='name' className='reg-name' placeholder='NAME' value={formData.name} onChange={(e) =>setformData({...formData,name:(e.target.value)})}></input>
                <input type='number' name='age' className='reg-age' placeholder='AGE' value={formData.age} onChange={(e) =>setformData({...formData,age:parseInt(e.target.value)})}></input>
                <input type='email' name='email' className='reg-email' placeholder='EMAIL' value={formData.email} onChange={(e) =>setformData({...formData,email:(e.target.value)})}></input>
                <button className='reg-btn' onClick={handleSubmit}>REGISTER</button>
                <span className='already-register'><Link to='/Login'>Click to Log-In</Link></span>
            </div>
        </div>
    )
}
export default Register