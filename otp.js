const dotenv = require("dotenv");
dotenv.config();

const http = require("http")
const fs = require("fs")
const path = require("path")
const qs = require("querystring")
const nodemailer = require('nodemailer');

const otps = {};

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GOOGLE_APP_PASSWORD?.replace(/\s/g, ""),
  },
});

const server = http.createServer((req,res)=>{
    if(req.method === 'GET' && req.url === '/') {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(fs.readFileSync(path.join(__dirname, 'otp.html'), 'utf-8'));
    } else if(req.method === 'POST' && req.url === '/send') {
        const otpCode = Math.floor(100000 + Math.random() * 900000);
        let body = "";
         req.on('data', (data) => body += data);
         req.on('end', async()=>{
            let {email} = qs.parse(body)
            
            try{
                await transporter.sendMail({
                       from : process.env.GMAIL_USER,
                       to : email,
                       subject : "OTP",
                       text : `YOUR OTP IS ${otpCode}`
                })
              
               otps[email] = {
                otp : otpCode,
                expire : Date.now() + 2 * 60 * 1000
               };
               res.end("OTP Sent")
            }catch(error){
                console.error("OTP email send failed:", error);
                res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
                res.end(`ERROR ${error}`)
            }
         })
    } else {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Not found");
    }
});

const port = process.env.PORT1 || 3001;

server.listen(port, () => {
  console.log("Running...");
});