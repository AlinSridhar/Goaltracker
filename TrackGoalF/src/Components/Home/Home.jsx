import './Home.css';
import { useState,useEffect } from 'react';
import axios from "axios";
import deelete from './delete-.png';
import { useNavigate } from 'react-router-dom';

function Home() {

    const [goals,setGoals] = useState([]);
    const [open, setOpen] = useState(false);
    const [pop,setPop] = useState("Add Goal");
    const navigate = useNavigate();

    //GETTING USER OBJECT THAT IS STORED LOCALLY DURING LOGIN
    const user = JSON.parse(localStorage.getItem('user'));
    const id = user.id;

    //FOR SAVING NEW GOALS
    const [newGoal,setNewGoal] = useState({
        goalname:'',
        goalcount:0
    });

    //TO DELETE GOALS
    const deleteGoal = (Id) => {
        const originalGoals = [...goals];
        setGoals(currentGoals => currentGoals.filter(goal => goal.id !== Id));
        axios.delete(`${process.env.REACT_APP_API_BASE_URL}/goals/${Id}`)
            .catch(err => {
                alert('Failed to delete goal: ' + (err.response?.data?.error || 'Server error'));
                setGoals(originalGoals);
            });
    };

    //TO INCREASE GOAL COUNT
    const countincrement = (i) => {
        setGoals(prevGoals => {
        let updatedGoals = [...prevGoals];
        const goal = updatedGoals[i];
        const current = goal.count + 1;

        //CHECKING IF GOAL IS COMPLLETED
        if (current === goal.total) {
            const newGoals = updatedGoals.filter((_, index) => index !== i);

            //IF GOAL IS COMPLETED THEN DELETING IT
            axios.delete(`${process.env.REACT_APP_API_BASE_URL}/goals/${goal.id}`)
                .catch(err => {
                    alert('Failed to delete goal: ' + err.response?.data?.error);
                    setGoals(updatedGoals);
                });
            return newGoals;
        } else {
            updatedGoals[i] = {
                ...goal,
                count: current
            };
            axios.patch(`${process.env.REACT_APP_API_BASE_URL}/goals/${goal.id}/increment`, {
                count: current
            }).catch(err => {
                alert('Failed to update goal: ' + err.response?.data?.error);
            });
            return updatedGoals;
        }
        });
    };

    //TO DECREASE GOAL COUNT
    const countdecrement = (i) => {
        setGoals(prevGoals => {
            const updatedGoals = [...prevGoals];
            const goal = updatedGoals[i];

            //CHECKING IF GOAL COUNT IS GREATER THAN 0
            if (goal.count > 0) {
                const newCount = goal.count - 1;
                updatedGoals[i] = {
                    ...goal,
                    count: newCount
                };
                axios.patch(`${process.env.REACT_APP_API_BASE_URL}/goals/${goal.id}/decrement`, {
                    count: newCount
                }).catch(err => {
                    alert('Failed to update goal: ' + err.response?.data?.error);
                });
            }
            return updatedGoals;
        });
    };

    //TO CHANGE TEXT FROM ADD GOAL TO CLOSE WHEN POPUP OPENS AND VICE VERSE
    const addGoalBtn = () =>{
        setOpen(!open);
        if(!open)
        setPop("Close");
        else
        setPop("Add Goal");
    }

    //ADD NEW GOAL
    const addgoalpop = (e) => {
    e.preventDefault();
    axios.post(`${process.env.REACT_APP_API_BASE_URL}/${id}/goals/add`, {
        goalname: newGoal.goalname,
        goalcount: parseInt(newGoal.goalcount)
    })
        .then(res => {
            setGoals(prev => [...prev, res.data]);
        })
        .catch(err => {
            alert('Failed to add goal: ' + err.response?.data?.error);
        });

    setNewGoal({ goalname: '', goalcount: 0 });
    setOpen(false);
    setPop("Add Goal");
};
    //ON CLICKING LOGOUT REMOVING THE USER OBJECT FROM LOCAL STORAGE
    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    useEffect(() => {
        const fetchgoals = async() => {
            await axios.get(`${process.env.REACT_APP_API_BASE_URL}/dashboard/${user.id}/`)
            .then(res => {
                console.log(res.data)
                setGoals(res.data); })
            .catch(err => {
                console.error(err);
                alert(err.response?.data?.error || "Error loading goals");
            });
        }
        fetchgoals();
},[user.id]); 


    return (
        <div className="contain">
            <div className="header">
                <h1>GOAL TRACKER</h1>
                <span><i>VICTORY BELONGS TO THE MOST TENACIOUS</i></span>
            </div>
            <div className="goalhead">
                <div className="goaltop">
                    <h1 className='my-goals'>My Goals</h1>
                    <button className="goalbtn" onClick={addGoalBtn}>{pop}</button>
                </div>
                {open && (
                    <div className="addgoal">
                        <div className="popup-form">
                            <input type="text" placeholder="Goal Name" className="popup-name" onChange={(e)=>{ setNewGoal({...newGoal,goalname:(e.target.value)})}}></input>
                            <input type="number" placeholder="Goal Count" className="popup-cnt" onChange={(e)=>{ setNewGoal({...newGoal,goalcount:parseInt(e.target.value)})}}></input>
                            <button onClick={addgoalpop} className='popup-btn'>Add goal</button>
                        </div>
                    </div>
                )
                }
                
                {goals.map((goal,i) =>(<div className="goals" key={goal.id}>
                    <div className='imgd'>
                        <h2>{goal.name}</h2>
                        <img src={deelete} className='img' onClick={() => deleteGoal(goal.id)}></img>
                    </div>
                    <div className="progressbar">
                        <div className="progress" style={{ width: `${(goal.count / goal.total) * 100}%` }}></div>
                    </div>
                    <span className="count">{goal.count}/{goal.total}</span>
                    <div className="counter">
                        <button className="counterbtn" onClick={()=>countdecrement(i)}>-</button>
                        <p className="counternum">{goal.count}</p>
                        <button className="counterbtn" onClick={()=>countincrement(i)}>+</button>
                    </div>
                </div>))
                
                }
            </div>
            <div className="stats">
                <h1 style={{ paddingLeft: '15px' }}>STATS</h1>
                <div style={{ display: 'flex' }}>
                    <div className="stat com">
                        <span>COMPLETED</span>
                        <h1>{user.completed}</h1>
                    </div>
                    <div className="stat ong">
                        <span>ONGOING</span>
                        <h1>{user.ongoing}</h1>
                    </div>
                </div>
            </div>
            <div className='logout'>
                <button onClick={handleLogout}>LOGOUT</button>
            </div>
        </div>
    );
}

export default Home;
