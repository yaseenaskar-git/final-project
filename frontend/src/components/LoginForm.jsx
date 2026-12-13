import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function LoginForm(){

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    async function handleSubmit(event) {
        event.preventDefault();

        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: username,
                password: password
            })
        });

        const data = await response.json();

        if (response.ok) {
            sessionStorage.setItem("token", data.token);
            sessionStorage.setItem("department", JSON.stringify(data.department));

            navigate("/deptdashboard");
        } else {
            alert(data.error);
        }
        
    }

    

    return(
        <form className="LoginForm" onSubmit={handleSubmit}>
            <div>
                <label htmlFor="username">Username: </label>
                    <input
                        type="text"
                        id="username"
                        name="username"
                        placeholder="Username"
                        value={username}
                        onChange={(event) => setUsername(event.target.value)}
                    />
            </div>

            <br />
            
            <div>
                <label htmlFor="password">Password: </label>
                <input type="password" id="password" name="password" placeholder="Password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}></input>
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