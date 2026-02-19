const events = require('../models/EventModel')

const getAllEvents = async (req, res) => {
    try {
        return res.status(200).json({events})
    } catch (error) {
        return res.status(500).json({message: "Internal server error during fetching events"})
    }
}

const createEvent = async (req, res) => {
    try {
        const {title, description, date, time} = req.body;

        if(!title || !description || !date || !time){
            return res.status(400).json({message: "All fields are required"})
        }

        const newEvent = {
            id: events.length + 1,
            title,
            description,
            date,
            time,
            participants: []
        }

        events.push(newEvent);

        return res.status(201).json({
            message: "Event created successfully",
            event: newEvent
        })
    } catch (error) {
        return res.status(500).json({message: "Internal server error during creating event"})
    }
}

const updateEvent = async (req, res) => {
    try {
        
        const eventId = parseInt(req.params.id);
        const {title, description, date, time} = req.body;
        
        const eventIndex = events.findIndex(event => event.id === eventId);
        if(eventIndex === -1){
            return res.status(404).json({message: "Event not found"})
        }
        
        events[eventIndex] = {
            ...events[eventIndex],
            title: title || events[eventIndex].title,
            description: description || events[eventIndex].description,
            date: date || events[eventIndex].date,
            time: time || events[eventIndex].time
        }

        return res.status(200).json({
            message: "Event updated successfully",
            event: events[eventIndex]
        })
    } catch (error) {
        return res.status(500).json({message: "Internal server error during updating event"})
    }
}

const deleteEvent = async (req, res) => {
    try {
        const eventId = parseInt(req.params.id);

        const eventIndex = events.findIndex(event => event.id === eventId);

        if(eventIndex === -1){
            return res.status(404).json({message: "Event not found"})
        }

        events.splice(eventIndex, 1);

        return res.status(200).json({message: "Event deleted successfully"})
    } catch (error) {
        return res.status(500).json({message: "Internal server error during deleting event"})
    }
}

module.exports = {getAllEvents, createEvent, updateEvent, deleteEvent}