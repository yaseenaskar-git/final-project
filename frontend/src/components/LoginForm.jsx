
function LoginForm(){
    return(
        <form className="LoginForm">
            <div>
                <label htmlfor="DepartmentID">Department ID: </label>
                <input type="text" id="DepartmentID" name="DepartmentID" placeholder="Department ID"></input>
            </div>

            <br />
            
            <div>
                <label htmlfor="password">Password: </label>
                <input type="password" id="password" name="password" placeholder="Password"></input>
            </div>

            <br />

            <div>
                <input type="submit"></input>
            </div>

        </form>
    )
}

export default LoginForm