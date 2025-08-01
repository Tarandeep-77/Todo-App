const nodemailer = require('nodemailer');
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'tarandeepk105@gmail.com',
        pass: 'hihd tvdn wfdx jmwn'
    }
});


async function sendEmail(toEmail) {
    const mailOptions = {
        from: 'tarandeepk105@gmail.com',
        to: toEmail,
        subject: 'Testing Email',
        text: 'Hello Jashanpreet Singh(Taran de pyare veerji)!',
    };

    try {
        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent:', info.response);
    } catch (error) {
        console.error('Error sending email:', error);
    }
}

module.exports = sendEmail;