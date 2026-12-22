# MT2-LABEXAM: Cinema Ticket Booking Application

## Run Part A
    npm install
    node expressApp.js
Server: http://localhost:3000

## Endpoints
| Method | URL | Purpose |
|---|---|---|
| GET | / | Welcome page |
| GET | /contact | Name, address, show timings |
| GET | /movies | All movies |
| GET | /movies/available | Movies with seats left |
| GET | /movies/:id | One movie |
| POST | /movies | Add a movie (201, 400, 409) |
| PUT | /movies/:id | Update a movie (200, 400, 404) |
| DELETE | /movies/:id | Delete a movie (200, 404) |

## Run Part B
Start MongoDB, open mongosh, and run the blocks in `cinema.mongodb.js` in order.
