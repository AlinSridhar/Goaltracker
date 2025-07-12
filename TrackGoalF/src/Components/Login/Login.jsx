import './login.css'
function Login()
{
    return(
        <div className="login">
            <div className="box">
                <h2 className="head">LOGIN</h2>
                <form>
                    <label className='label'>USERNAME:</label>
                    <input type="text" className='type'></input><br/><br/>
                    <label className='label'>PASSWORD:</label>
                    <input type="password" className='type'></input><br></br>
                    <button type="submit"  className='sub'>LOGIN</button>
                </form>
            </div>
        </div>
    )
}
export default Login