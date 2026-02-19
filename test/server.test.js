const request = require('supertest');
const express = require('express');
require("dotenv").config();

// Setup Test App
const app = express();
app.use(express.json());

// Import Routes
const authRoute = require('../routes/AuthRoute');
const eventRoute = require('../routes/EventRoute');
const attendeeRoute = require('../routes/AttendeeRoute');

app.use('/users', authRoute);
app.use('/events', eventRoute);
app.use('/event/:id', attendeeRoute); // Adjusted to match index.js logic

describe('Virtual Event Management Platform API Tests', () => {
    let organizerToken;
    let attendeeToken;
    let eventId;

    // --- Authentication Tests ---
    it('POST /users/signup - should register an organizer successfully', async () => {
        const res = await request(app)
            .post('/users/signup')
            .send({
                name: "Organizer User",
                email: "organizer@test.com",
                password: "password123",
                role: "organizer"
            });
        expect(res.statusCode).toEqual(201);
    });

    it('POST /users/signup - should register an attendee successfully', async () => {
        const res = await request(app)
            .post('/users/signup')
            .send({
                name: "Attendee User",
                email: "attendee@test.com",
                password: "password123",
                role: "attendee"
            });
        expect(res.statusCode).toEqual(201);
    });

    it('POST /users/login - should return a token for organizer', async () => {
        const res = await request(app)
            .post('/users/login')
            .send({ email: "organizer@test.com", password: "password123" });
        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('token');
        organizerToken = res.body.token;
    });

    // --- Event Management Tests (Organizers) ---
    it('POST /events - should allow organizer to create an event', async () => {
        const res = await request(app)
            .post('/events')
            .set('Authorization', `Bearer ${organizerToken}`)
            .send({
                title: "Annual Tech Summit",
                description: "A virtual conference for developers",
                date: "2026-05-15",
                time: "10:00 AM"
            });
        expect(res.statusCode).toEqual(201);
        eventId = res.body.event.id;
    });

    it('GET /events - should fetch all events for logged in users', async () => {
        const res = await request(app)
            .get('/events')
            .set('Authorization', `Bearer ${organizerToken}`);
        expect(res.statusCode).toEqual(200);
        expect(Array.isArray(res.body.events)).toBe(true);
    });

    it('PUT /events/:id - should update the event', async () => {
        const res = await request(app)
            .put(`/events/${eventId}`)
            .set('Authorization', `Bearer ${organizerToken}`)
            .send({ title: "Updated Tech Summit" });
        expect(res.statusCode).toEqual(200);
        expect(res.body.event.title).toBe("Updated Tech Summit");
    });

    // --- Attendee & Authorization Tests ---
    it('POST /attendee/register/:id - should allow attendee to register', async () => {
        // Login as attendee first
        const loginRes = await request(app)
            .post('/users/login')
            .send({ email: "attendee@test.com", password: "password123" });
        attendeeToken = loginRes.body.token;

        const res = await request(app)
            .post(`/event/${eventId}/register`)
            .set('Authorization', `Bearer ${attendeeToken}`);
        expect(res.statusCode).toEqual(200);
    });

    it('POST /events - should deny event creation for attendees (RBAC check)', async () => {
        const res = await request(app)
            .post('/events')
            .set('Authorization', `Bearer ${attendeeToken}`)
            .send({ title: "Hack Event", description: "...", date: "..", time: ".." });
        expect(res.statusCode).toEqual(403);
    });

    // --- Deletion Test ---
    it('DELETE /events/:id - should allow organizer to delete event', async () => {
        const res = await request(app)
            .delete(`/events/${eventId}`)
            .set('Authorization', `Bearer ${organizerToken}`);
        expect(res.statusCode).toEqual(200);
    });
});