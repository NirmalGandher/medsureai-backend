const Contact = require("../models/Contact");
const nodemailer = require("nodemailer");

exports.sendMessage = async(req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        // Save in DB
        const newMessage = new Contact({ name, email, subject, message });
        await newMessage.save();

        // Email transport
        const transporter = nodemailer.createTransport({
            service: "gmail", // or use SMTP for production
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        // Mail Options
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER, // tumhari email
            subject: `📩 New Contact Message: ${subject}`,
            text: `From: ${name} <${email}>\n\nMessage:\n${message}`
        };

        await transporter.sendMail(mailOptions);

        res.status(201).json({ success: true, msg: "Message sent successfully!" });
    } catch (err) {
        console.error("Contact error:", err);
        res.status(500).json({ success: false, msg: "Failed to send message" });
    }
};