const http = require("http");
const fs = require("fs");
const qs = require("querystring");
const dotenv = require("dotenv").config();

const port = process.env.PORT2;

const server = http.createServer((req, res) => {
  if (req.url == "/" && req.method == "GET") {
    res.end(fs.readFileSync("students.html", "utf8"));
  } else if (req.url == "/register" && req.method == "POST") {
    fs.readFile("students.json", "utf8", (error, data) => {
      if (error) {
        console.log(error);
        res.end('Error')
      } else {
        let users = data? JSON.parse(data) : []
        let body = "";
        req.on("data", (d) => (body += d));
        req.on("end", () => {
          let user = qs.parse(body);
            users.push({
             name: user.name,
             email : user.email,
             password : user.password
        })
        fs.writeFileSync('students.json',JSON.stringify(users,null,2))
        });
      
        res.end('User Registered');
      }
    });
  }
});

server.listen(port, () => {
  console.log("server is Running...");
});
