const express = require('express');
const app = express();
require("dotenv").config();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const authRoute = require('./routes/AuthRoute');
const eventRoute = require('./routes/EventRoute');
const attendeeRoute = require('./routes/AttendeeRoute');

app.use('/users', authRoute);
app.use('/events', eventRoute);
app.use('/event/:id', attendeeRoute);


app.listen(port, (err) => {
    if (err) {
        console.error(`Error starting server on port ${port}:`, err);
    } 
    console.log(`Server is running on port ${port}`);
});