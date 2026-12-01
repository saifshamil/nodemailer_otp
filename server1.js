// // npx nodemon server1.js
const dotenv = require("dotenv");
dotenv.config();

const http = require("http")
const fs = require("fs")
const path = require("path")
const qs = require("querystring")
const nodemailer = require('nodemailer')

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GOOGLE_APP_PASSWORD?.replace(/\s/g, ""),
  },
});


const port = process.env.PORT || 3000;

const server = http.createServer((req,res)=>{
  if(req.url == '/' && req.method == 'GET') {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end(fs.readFileSync(path.join(__dirname, "form.html"), "utf-8"))
  }
  else if(req.url == '/save' && req.method == 'POST'){
    let body = "";
    req.on('data', (chunk) => body += chunk.toString());
    req.on('end',async () => {
      const formData = qs.parse(body);
      console.log("Form submission:", formData);
      try {
        await transporter.sendMail({
          from: process.env.GMAIL_USER,
          to: formData.email,
          subject: "Hello Demo Mail",
          text: `Dear ${formData.name}, Thanx !`
        });
        res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Form submitted successfully.");
      } catch (error) {
        console.error("Email send failed:", error);
        res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Email could not be sent.");
      }
    })
  }
})









server.listen(port, () => {
  console.log("Running...");
});
