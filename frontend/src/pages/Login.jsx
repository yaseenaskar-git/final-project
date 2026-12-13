import EventsAtRio from "../components/Header"
import LoginForm from "../components/LoginForm"
import EventsFooter from "../components/Footer"
import "../App.css"

function Login() {
  
  return (
    <main className="login">
        <EventsAtRio />
        <LoginForm />
        <EventsFooter />
    </main>
  )
}

export default Login

