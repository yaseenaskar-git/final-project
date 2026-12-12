// Using the react link feature to connect buttons to routes
import { Link } from "react-router-dom"

function DeptLogin(){
    return (
        <>        
            {/* Link acts like a button */} {/* Even the comment has to be in a parent element */}
            <Link className="DeptLoginLink" to="/login">Department Login</Link>
        </>


    )
}

export default DeptLogin