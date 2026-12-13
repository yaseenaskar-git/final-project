// importing use state
import { useState } from "react";



function CurrentDate(props) {
  return (
    <p>{props.monthYear}</p>
  )

}

//child component of Calendar
function MonthBack(props){
    return (
        <button onClick={() => {
            let previousMonth = new Date(props.selectedDate);
            previousMonth.setMonth(previousMonth.getMonth() -1);
            props.setSelectedDate(previousMonth)
        }}>{"<<"}</button>
    )

}

function MonthFront(props){
    
    
    return(
        <button onClick={() => {
            let nextMonth = new Date(props.selectedDate);
            nextMonth.setMonth(nextMonth.getMonth() + 1);
            props.setSelectedDate(nextMonth)
            }}>{">>"}
        
        </button>
    )
}

function WeekBack(props){
    return (
        <button className="WeekBack" onClick={() => {
            let previousWeek = new Date(props.selectedDate);
            previousWeek.setDate(previousWeek.getDate()-7);
            props.setSelectedDate(previousWeek)

        }}>{"<"}</button>
    )

}

function WeekFront(props){
    return(
        <button className="WeekFront" onClick={() => {
            let nextWeek = new Date(props.selectedDate);
            nextWeek.setDate(nextWeek.getDate()+7);
            props.setSelectedDate(nextWeek)

        }}>{">"}</button>
    )
}

function DayBlocks(props){
    let isSelected = props.date.toDateString() === props.selectedDate.toDateString()

    
    return(        
        <button className={isSelected ? "DayBlocks DaySelected" : "DayBlocks"}
            onClick={() => props.setSelectedDate(props.date)}>
            <p>{props.day}</p>
            <p>{props.monthAndDay}</p>

        </button>

    )
}

function CalendarGrid(props){

    let date = new Date(props.selectedDate);

    let daysSinceMonday = (date.getDay() + 6) % 7;

    date.setDate(date.getDate()- daysSinceMonday)

    // Monday
    let formatedDate = date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
    });

    // Tuesday
    let tueDate = new Date(date);
    tueDate.setDate(tueDate.getDate() + 1);
    let formatedTueDate = tueDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
    });

    // Wednesday
    let wedDate = new Date(date);
    wedDate.setDate(wedDate.getDate() + 2);
    let formatedWedDate = wedDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
    });

    // Thursday
    let thuDate = new Date(date);
    thuDate.setDate(thuDate.getDate() + 3);
    let formatedThuDate = thuDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
    });

    // Friday
    let friDate = new Date(date);
    friDate.setDate(friDate.getDate() + 4);
    let formatedFriDate = friDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
    });

    // Saturday
    let satDate = new Date(date);
    satDate.setDate(satDate.getDate() + 5);
    let formatedSatDate = satDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
    });

    // Sunday
    let sunDate = new Date(date);
    sunDate.setDate(sunDate.getDate() + 6);
    let formatedSunDate = sunDate.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
    });

    return(
        <>
        <DayBlocks day="Mon" monthAndDay={formatedDate} 
        date={date} 
        selectedDate={props.selectedDate} 
        setSelectedDate={props.setSelectedDate}/>

        <DayBlocks day="Tue" monthAndDay={formatedTueDate}
        date={tueDate} 
        selectedDate={props.selectedDate} 
        setSelectedDate={props.setSelectedDate} />

        <DayBlocks day="Wed" monthAndDay={formatedWedDate}
        date={wedDate} 
        selectedDate={props.selectedDate} 
        setSelectedDate={props.setSelectedDate} />

        <DayBlocks day="Thu" monthAndDay={formatedThuDate}
        date={thuDate} 
        selectedDate={props.selectedDate} 
        setSelectedDate={props.setSelectedDate} />

        <DayBlocks day="Fri" monthAndDay={formatedFriDate}
        date={friDate} 
        selectedDate={props.selectedDate} 
        setSelectedDate={props.setSelectedDate} />

        <DayBlocks day="Sat" monthAndDay={formatedSatDate}
        date={satDate} 
        selectedDate={props.selectedDate} 
        setSelectedDate={props.setSelectedDate} />

        <DayBlocks day="Sun" monthAndDay={formatedSunDate}
        date={sunDate} 
        selectedDate={props.selectedDate} 
        setSelectedDate={props.setSelectedDate} />

    </>
    )
}

function Calendar(props){

    
    let selectedDate = props.selectedDate;
    let setSelectedDate = props.setSelectedDate;

    // Keep the rest of your calendar code here.
      
    let monthYear = selectedDate.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric'
    });

    return(
        <>
            <CurrentDate monthYear={monthYear}/>
            <MonthBack selectedDate={selectedDate} setSelectedDate={setSelectedDate}/>
            <WeekBack selectedDate={selectedDate} setSelectedDate={setSelectedDate}/>
            <CalendarGrid selectedDate={selectedDate} setSelectedDate={setSelectedDate}/>
            <WeekFront selectedDate={selectedDate} setSelectedDate={setSelectedDate} />
            <MonthFront selectedDate={selectedDate} setSelectedDate={setSelectedDate} />
            
            
        </>
    )
}

export default Calendar