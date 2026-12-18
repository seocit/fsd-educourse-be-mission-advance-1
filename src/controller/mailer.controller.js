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
      to: `A Test User <${email}>`,
      subject: "Hello from Mailtrap",
      text: "This is a test e-mail message.",
      html: `<h1>Verifikasi email educourse</h1>
              <p>kamu melakukan register akun pada web educourse, untuk memastikan bahwa kamu yang melakukan register akun silahkan klik link di bawah ini, jika tidak abaikan pesan ini</p>
              <a href="http://localhost:3000/api/auth/user-verification?verificationToken=${token}">verifikasi email</a>
              `
              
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
