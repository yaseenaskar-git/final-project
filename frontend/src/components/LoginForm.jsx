import { Link } from "react-router-dom"

function LoginForm(){
    return(
        <form className="LoginForm">
            <div>
                <label htmlFor="DepartmentID">Department ID: </label>
                <input type="text" id="DepartmentID" name="DepartmentID" placeholder="Department ID"></input>
            </div>

            <br />
            
            <div>
                <label htmlFor="password">Password: </label>
                <input type="password" id="password" name="password" placeholder="Password"></input>
            </div>

            <br />

            <div>
                <input type="submit" />
            </div>
            
            <br />

            <div className="returnToHomeLink">
                <Link to="/">Back To Home Page</Link>
            </div>

        </form>
    )
}

export default LoginForm