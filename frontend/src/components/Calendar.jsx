
function CurrentDate() {
  let monthYear = new Date().toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  //created based on copy
  return <p>{monthYear}</p>; // Outputs: December 2026
}

function MonthBack(){
    return (
        <button>{"<<"}</button>
    )

}

function MonthFront(){
    return(
        <button>{">>"}</button>
    )
}

function WeekBack(){
    return (
        <button className="weekBack">{"<"}</button>
    )

}

function WeekFront(){
    return(
        <button className="weekFront">{">"}</button>
    )
}

function DayBlocks(props){
    return(
        <button className="dayBlocks">
            <p>{props.day}</p>
            <p>{props.monthAndDay}</p>
        </button>
        
    )
}

function CalendarGrid(){
    return(
        <>
            <DayBlocks day="Mon" monthAndDay="Dec - 7" />
            <DayBlocks day="Tue" monthAndDay="Dec - 8" />
            <DayBlocks day="Wed" monthAndDay="Dec - 9" />
            <DayBlocks day="Thu" monthAndDay="Dec - 10" />
            <DayBlocks day="Fri" monthAndDay="Dec - 11" />
            <DayBlocks day="Sat" monthAndDay="Dec - 12" />
            <DayBlocks day="Sun" monthAndDay="Dec - 13" />
        </>
    )
}

function Calendar(){
    return(
        <>
            <CurrentDate />
            <MonthBack />
            <WeekBack />
            <CalendarGrid />
            <MonthFront />
            <WeekFront />
            
        </>
    )
}

export default Calendar