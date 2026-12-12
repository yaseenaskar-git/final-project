import urglogo from "../assets/urglogo.png"

function EventsAtRio(){
// in react components instead of multiple return statements, we use the return ()    
    return ( 
/* react components or functions return one parent
element so we put everything inside one element div*/
    <div className="Header">
        <h1>Events At Rio</h1>
        {/*jsx syntax supports self closing elements*/}
        <img src={urglogo} alt="University of Rio Grande logo" />
    </div>
    )
}

export default EventsAtRio