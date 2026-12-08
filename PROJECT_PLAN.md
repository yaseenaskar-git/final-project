# Final Application Planning and Architecture

## Problem Statement and Target User

The application will help the students of the University of Rio Grande stay informed and up to date with the events that are happening on campus in one place. 

The primary target users are the students of the University of Rio Grande.

## MVP and Stretch Goals

### MVP Goals
- List of events based on date
- Changing the date to see different events
- Filtering events by built-in filters

### Stretch Goals
- Only allowing organizer to create and delete events
- Viewing additional details of events via a "Additional details" button for every event box
- Adding a search bar to search for events by name of keywords
- Ticket purchasing feature 
- Notifications feature when new events are added

## User Stories

>**Story 1:** As a student in the University of Rio Grande, I want to be able to see all on campus events in one place so that I am aware of them in time to attend. 

>**Story 2:** As a student in the University of Rio Grande, I want to be able to filter all on campus events so that I can see all the events I am interested in attending. 

>**Story 3:** As a student in the University of Rio Grande, I want to be able to view details of events so that I know when and where an event will occur.

## Acceptance Criteria

**Story 1 Acceptance Criteria:** 
- When the user clicks the singular arrow on either side (left indicating back in time and right indicating the future), the dates change by one week from initial week. 
- When the user clicks the double arrows, the date changes by one month from initial week.
- When the user selects a date with no events, a feedback such as "No events on this day" should appear.
- When the user selects a filter that has no events on a specific day, a feedback such as "No "Filter" events on this day" should appear.
- Test: Ask users to find an event in the next day, next week, and next month.

**Story 2 Acceptance Criteria:**
- User is able to press the filter options check boxes to select filters. 
- User is able to use the reset filters button in the filter pop up to reset filters.
- Persistence in design should be present as filters should not reset when dates change.
- When filters are selected, a feedback like "Filters ON" should appear on the main screen.
- Test: Ask user to find "Men Soccer Varsity" events only.

**Story 3 Acceptance Criteria:**
- Event details should be displayed in the event boxes in the list.
- Test: Ask the user to find the date, time, and location of a Men's Basketball Varsity event. 

## Data Model

### Database Table 1
| Table                 | Events      |
| :---                  |    :---:    |
| Primary Key           | EventID     |
| Text Field            | Name        |
| Date Field            | Date        |
| Time Field            | Time        |
| Short text Field      | Location    |
| Short text Field      | Category    |

## View, Routes, and User Flow

### Views and Routes:
- Home page - localhost:5173/home 
- Filter pop up when clicking on the filter button

### Possible user flow:
Home → View events list → Attends event

## API Endpoints

- GET /api/events?date=2026-12-03

## Milestones and Risks

### Milestones:
- Prepare project folder with dependencies (node.js, vite, react, express, and SQLite)
- Create database tables and add testing information 
- Build API endpoints with Express
- Create frontend interface with React
- Integrate frontend, backend, and database 
- Test features and fix problems
- Deploy and document application

### Risks:
>One scope risk is creating user and organizers login (authentication and authorization) functionality while it is not necessary for the MVP. To mitigate this, the organizer's privileges have been put in the stretch goals to make sure the implementation of the current MVP does not include them. In addition, the final application planning and architecture is to be followed precisely during implementation.

>One technical functionality is making sure the filters do not reset when the date changes. A solution to this problem could be storing selected filters in React state so that changing dates doesn't reset them.

> Another technical functionality risk is the frontend not being able to retrieve events from the database. This will be tested via the GET API endpoint.

