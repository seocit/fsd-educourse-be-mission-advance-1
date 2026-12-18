const nodemailer = require("nodemailer");

const user = process.env.MAILER_USERNAME
const pass = process.env.MAILER_PASSWORD

var transport = nodemailer.createTransport({
  host: "sandbox.smtp.mailtrap.io",
  port: 2525,
  auth: {
    user: user,
    pass: pass
  }
});

const sendUserVerification = (email, token) =>{
    
    transport.sendMail({
      from: "Private Person <from@example.com>",
      to: "A Test User <to@example.com>",
      subject: "Hello from Mailtrap",
      text: "This is a test e-mail message."
    }, (error, info) => {
      if (error) {
        return console.log(error);
      }
      console.log("Message sent: %s", info.messageId);
    });

}

module.exports = {
    sendUserVerification
}
