const nodemailer=require('nodemailer')

const sendEmail =async options=>{
  // 1)create a transponder
  const transporter=nodemailer.createTransport({
     host: process.env.EMAIL_HOST,
     port: process.env.EMAIL_PORT,
    auth:{
      user:process.env.EMAIL_MAILER,
      pass:process.env.EMAIL_PASSWORD
    }
  })

  // 2)mention the options for the email

  const mail_options={
    from:'vishnuArun <vishnuarun2525@gmail.com',
    to:options.email,
    subject:options.subject,
    text:options.message
  }
  // 3)send the email
  await transporter.sendMail(mail_options)
}
module.exports=sendEmail