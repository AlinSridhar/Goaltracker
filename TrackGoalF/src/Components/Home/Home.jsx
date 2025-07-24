import './Home.css';
import '../../App.css';
import { useState,useEffect } from 'react';
function Home() {
    const [count,setCount] = useState(0);
    const progress = (count/12*100)+'%';
    const [goals,setGoals] = useState([]);

    const countincrement=()=>{
        if(count<12)
        setCount(count+1);
    }
    const countdecrement=()=>{
        if(count>0)
        setCount(count-1);
    }

    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(()=>{
        axios.get('http://localhost:2000/dashboard/${user.id}')
        .then(res => {setGoals(res.data);})
        .catch(err => { alert(err.response?.data?.error);});
    },[]);
    return (
        <div className="contain">
            <div className="header">
                <h1>GOAL TRACKER</h1>
                <span><i>VICTORY BELONGS TO THE MOST TENACIOUS</i></span>
            </div>
            <div className="goalhead">
                <div className="goaltop">
                    <h1>My Goals</h1>
                    <button className="goalbtn">Add Goal</button>
                </div>
                

                <div className="goals">
                    <h2>GOAL NAME</h2>
                    <div className="progressbar">
                        <div className="progress" style={{width:progress}}></div>
                    </div>
                    <span className="count">{count}/12</span>
                    <div className="counter">
                        <button className="counterbtn" onClick={countdecrement}>-</button>
                        <p className="counternum">{count}</p>
                        <button className="counterbtn" onClick={countincrement}>+</button>
                    </div>
                </div>
            </div>
            <div className="stats">
                <h1 style={{ paddingLeft: '15px' }}>STATS</h1>
                <div style={{ display: 'flex' }}>
                    <div className="stat com">
                        <span>COMPLETED</span>
                        <h1>6</h1>
                    </div>
                    <div className="stat ong">
                        <span>ONGOING</span>
                        <h1>5</h1>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;
