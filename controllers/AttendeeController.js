const events = require('../models/EventModel');
const nodemailer = require('nodemailer');

const registerAttendee = async (req, res) => {
    try {
        const eventId = parseInt(req.params.id);
        const userId = req.user.id;
        const email = req.user.email;

        const event = events.find(event => event.id === eventId);
        if(!event){
            return res.status(404).json({message: "Event not found"})
        }

        // check if user is already registered in the event
        if(event.participants && event.participants.includes(userId)){
            return res.status(400).json({message: "User already registered for this event"})
        }

        event.participants.push(userId);

        await sendEmailNotification(email, event.title);

        return res.status(200).json({
            message: "User registered for the event successfully", 
            event:event.title
        })
        
    } catch (error) {
        return res.status(500).json({message: "Internal server error during event registration"})
    }
}

const sendEmailNotification = async (email, eventTitle) => {
    try {
        // create transporter
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        })
        // actual html content
        const htmlContent = `
            <div style="font-family: Arial, sans-serif; border: 1px solid #ddd; padding: 20px; border-radius: 10px;">
                <h2 style="color: #4CAF50;">Registration Confirmed!</h2>
                <p>Hi there,</p>
                <p>You have successfully registered for the event: <strong>${eventTitle}</strong>.</p>
                <p>We look forward to seeing you there!</p>
                <hr style="border: 0; border-top: 1px solid #eee;" />
                <footer style="font-size: 0.8em; color: #777;">
                    Virtual Event Management Platform | 2026
                </footer>
            </div>
            `;
        // send email
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: `Registration Confirmed: ${eventTitle}`,
            html: htmlContent
        }

        await transporter.sendMail(mailOptions);
        console.log(`Email sent to ${email} for event ${eventTitle}`);
        return true;

    } catch (error) {
        console.error("Email failed to send:", error);
    }
}

module.exports = {registerAttendee}