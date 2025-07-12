import './Home.css';
import axios from 'axios';
import { useEffect, useState } from 'react';

function Home() {
    const [goals, setGoals] = useState([]);
    const [goalText, setGoalText] = useState('');
    const [count, setCount] = useState(0);

    useEffect(() => {
        axios.get("http://localhost:8080/api/goals")
            .then(response => setGoals(response.data))
            .catch(error => console.error("Error fetching goals"));
    }, []);

    function postgoal() {
        const newGoal = {
            goal: goalText,
            count: count
        };

        axios.post("http://localhost:8080/api/goals", newGoal)
            .then(response => {
                console.log("Goal added:", response.data);
                setGoals([...goals, response.data]);
                setGoalText("");
                setCount(0);
            })
            .catch(error => console.error("Error adding goal"));
    }

    return (
        <div>
            <div className="nav">
                <h2 className="heading">GOAL TRACKER</h2>
                <h2>USERNAME</h2>
            </div>

            <div className='add'>
                <input
                    type='text'
                    placeholder='TYPE YOUR GOAL HERE'
                    className='textadd'
                    value={goalText}
                    onChange={(e) => setGoalText(e.target.value)}
                />
                <input
                    type="number"
                    placeholder='COUNT'
                    className='cntbt'
                    value={count}
                    onChange={(e) => setCount(parseInt(e.target.value))}
                />
                <div className='btdiv'>
                    <button className='addbt' onClick={postgoal}>ADD GOAL</button>
                </div>
            </div>

            <div id="goals">
                {goals.map((goal, index) => (
                    <div key={index} className='goalss'>
                        <h2 className='goalshow'>{goal.goal}</h2>
                        <h2 className='countshow'>{goal.count}</h2>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Home;
