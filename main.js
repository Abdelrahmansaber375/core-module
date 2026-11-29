//Coding Questions
// 1
// const path = require("node:path")
// function logs(){
//     console.log({
//     File: __filename,
//     Dir: __dirname});
// }
// logs()
// 2
// const path = require("node:path");
// function base(filePath){
//     return path.basename(filePath);
// }
// console.log(base("/user/files/report.pdf"));
// 3
// const path = require("node:path");
// function build(par){
//     return path.join(`${par.dir}`,`${par.name}${par.ext}`);
//     // or
//     // return path.format(par);
// }
// console.log(build({ dir:"/folder", name:"app", ext:".js"}));

//4
// const path = require("node:path");

// function extenstio(par){
//     return path.extname(par);
// }
// console.log(extenstio("/docs/readme.md"))
//5
// const path = require("node:path");

// function par(par){
//     return {
//         Name:path.parse(par).name,
//         Ext:path.extname(par)
//     };
// }
// console.log(par("/home/app/main.js"));

//6
// const path = require("node:path");
// function test(par){
//     return path.isAbsolute(par)
// }
// console.log(test("/home/user/file.txt"));
// 7
// const path = require("node:path");
// function join(...par){
//     return path.join(...par)
// }
// console.log(join("src","components", "App.js"));
// 8
// const path = require("node:path");
// function a(par){
//     return path.resolve(par);
// }
// console.log(a("./main.js"));
// 9
// const path = require("node:path");
// function cond(...par){
//     return path.join(...par)
// }
// console.log(cond("/folder1", "folder2/file.txt"));
// 10

// const fs = require("node:fs");
// const path = require("node:path");


// function dele(paths){
//     fs.unlink(paths,(err)=>{
//         if(err){
//             console.log(err);
//             return;
//         }
//         console.log(`The ${path.basename(paths)} is deleted`);
//     });
// }
// dele("./file.txt");
// 11
// const fs = require("node:fs");
// function creat(paths){
//     try {
//         fs.mkdirSync(paths,{recursive:true});
//         return "Success"
//     } catch (error) {
//         return error
//     }
    
// }
// console.log(creat("./learn"));
// 12
// const Events = require("node:events")
// const emitter = new Events()
// emitter.on("Start",() => {
//     console.log("Welcome event triggered!");
// });
// emitter.emit("Start");
//13
// const Events = require("node:events");
// const emitter = new Events();
// emitter.on("login",(userName) => {
//     console.log(`User logged in:${userName}`);
// })
// emitter.emit("login","Ahmed");
// 14
// const fs = require('node:fs');
// function readFileSyncExample(filePath) {
//   try {
//     const data = fs.readFileSync(filePath, 'utf8');
//     console.log(`the file content => "${data}"`);
//   } catch (err) {
//     console.log(err);
//   }
// }
// readFileSyncExample('./notes.txt');
// 15
// const fs = require('node:fs');
// function write() {
//     fs.writeFile("./async.txt","Async save",(err)=>{
//         if(err){
//             console.log(err);
//         }

//     })
// }
// write()
// 16
// const fs = require("fs");
// console.log(fs.existsSync("./notes.txt"));
// 17
// const os = require("os");
// function test(){
//     return {
//         Platform:os.platform(),
//         Arch:os.arch()
//     }
// }
// console.log(test());
// 18
// const fs = require("fs");
// const read = fs.createReadStream("./async.txt",{encoding:"utf-8"});
// read.on("data",(chunk)=>{
//     console.log(chunk);
// })
// 19
// const fs = require("fs");
// const read = fs.createReadStream("./async.txt",{encoding:"utf-8"});
// const write = fs.createWriteStream("./mohamed.txt",{encoding:"utf-8"});
// read.on("data",(chunck)=>{
//     write.write(chunck);
// });
// read.on("end",()=>{
//     write.end();
// })
// write.on("finish",()=>{
//     console.log("File copied using streams");
    
// })
// // //20
// const fs = require('node:fs');
// const zlib = require('node:zlib');
// const { pipeline } = require('node:stream/promises');

// async function compressFile(inputPath, outputPath) {
//   try {
//     await pipeline(
//       fs.createReadStream(inputPath),
//       zlib.createGzip(),
//       fs.createWriteStream(outputPath)
//     );
//     console.log('File compressed successfully');
//   } catch (err) {
//     console.error('Pipeline failed:', err.message);
//   }
// }

// // Example usage:
// compressFile('./data.txt', './data.txt.gz');
// // // // PART 2
// 1



// const http = require("http");
// const fs = require("fs");
// const path = require("path");

// const filePath = path.join(__dirname, "users.json");

// const server = http.createServer((req, res) => {

//     if (req.method === "POST" && req.url === "/user") {

//         let body = "";

//         req.on("data", chunk => {
//             body += chunk;
//         });

//         req.on("end", () => {

//             const newUser = JSON.parse(body);

//             const users = JSON.parse(
//                 fs.readFileSync(filePath, "utf8")
//             );

//             // Check duplicate email
//             for (const id in users) {

//                 if (users[id].email === newUser.email) {

//                     res.writeHead(409, {
//                         "Content-Type": "application/json"
//                     });

//                     return res.end(JSON.stringify({
//                         message: "Email already exists"
//                     }));
//                 }
//             }

//             // Generate new ID
//             let newId = 1;

//             for (const id in users) {

//                 if (Number(id) >= newId) {
//                     newId = Number(id) + 1;
//                 }
//             }

//             // Add user
//             users[newId] = newUser;

//             // Save to JSON file
//             fs.writeFileSync(
//                 filePath,
//                 JSON.stringify(users, null, 2)
//             );

//             res.writeHead(201, {
//                 "Content-Type": "application/json"
//             });

//             res.end(JSON.stringify({
//                 message: "User created successfully",
//                 id: newId
//             }));

//         });
//     }

//     else {
//         res.writeHead(404);
//         res.end("Route not found");
//     }

// });

// server.listen(3000, () => {
//     console.log("Server running on port 3000");
// });
// // // 2

// const http = require("http");
// const fs = require("fs");
// const path = require("path");

// const filePath = path.join(__dirname, "users.json");

// const server = http.createServer((req, res) => {

//     const url = new URL(req.url, "http://localhost");

//     if (req.method === "PATCH" &&
//         url.pathname.startsWith("/user/")) {

//         const id = url.pathname.split("/")[2];

//         let body = "";

//         req.on("data", chunk => {
//             body += chunk;
//         });

//         req.on("end", () => {

//             const updatedData = JSON.parse(body);

//             const users = JSON.parse(
//                 fs.readFileSync(filePath, "utf8")
//             );

//             // Check if user exists
//             if (!users[id]) {

//                 res.writeHead(404, {
//                     "Content-Type": "application/json"
//                 });

//                 return res.end(JSON.stringify({
//                     message: "User not found"
//                 }));
//             }

//             // Update user data
//             if (updatedData.name !== undefined) {
//                 users[id].name = updatedData.name;
//             }

//             if (updatedData.age !== undefined) {
//                 users[id].age = updatedData.age;
//             }

//             if (updatedData.email !== undefined) {
//                 users[id].email = updatedData.email;
//             }

//             // Save changes
//             fs.writeFileSync(
//                 filePath,
//                 JSON.stringify(users, null, 2)
//             );

//             res.writeHead(200, {
//                 "Content-Type": "application/json"
//             });

//             res.end(JSON.stringify({
//                 message: "User updated successfully"
//             }));

//         });
//     }

//     else {
//         res.writeHead(404);
//         res.end("Route not found");
//     }

// });

// server.listen(3000, () => {
//     console.log("Server running on port 3000");
// });

// // 3

// const http = require("http");
// const fs = require("fs");
// const path = require("path");

// const filePath = path.join(__dirname, "users.json");

// const server = http.createServer((req, res) => {

//     const url = new URL(req.url, "http://localhost");

//     if (req.method === "DELETE" &&
//         url.pathname.startsWith("/user/")) {

//         const id = url.pathname.split("/")[2];

//         const users = JSON.parse(
//             fs.readFileSync(filePath, "utf8")
//         );

//         // Check if user exists
//         if (!users[id]) {

//             res.writeHead(404, {
//                 "Content-Type": "application/json"
//             });

//             return res.end(JSON.stringify({
//                 message: "User not found"
//             }));
//         }

//         // Delete user
//         delete users[id];

//         // Save changes
//         fs.writeFileSync(
//             filePath,
//             JSON.stringify(users, null, 2)
//         );

//         res.writeHead(200, {
//             "Content-Type": "application/json"
//         });

//         res.end(JSON.stringify({
//             message: "User deleted successfully"
//         }));

//     }

//     else {
//         res.writeHead(404);
//         res.end("Route not found");
//     }

// });

// server.listen(3000, () => {
//     console.log("Server running on port 3000");
// });
// // 4

// const http = require("http");
// const fs = require("fs");
// const path = require("path");

// const filePath = path.join(__dirname, "users.json");

// const server = http.createServer((req, res) => {

//     if (req.method === "GET" && req.url === "/user") {

//         const users = JSON.parse(
//             fs.readFileSync(filePath, "utf8")
//         );

//         let result = "[";
//         let first = true;

//         for (const id in users) {

//             if (!first) {
//                 result += ",";
//             }

//             result += JSON.stringify({
//                 id: Number(id),
//                 ...users[id]
//             });

//             first = false;
//         }

//         result += "]";

//         res.writeHead(200, {
//             "Content-Type": "application/json"
//         });

//         res.end(result);
//     }

//     else {
//         res.writeHead(404);
//         res.end("Route not found");
//     }

// });

// server.listen(3000, () => {
//     console.log("Server running on port 3000");
// });
// // 5

// const http = require("http");
// const fs = require("fs");
// const path = require("path");

// const filePath = path.join(__dirname, "users.json");

// const server = http.createServer((req, res) => {

//     const url = new URL(req.url, "http://localhost");

//     if (req.method === "GET" &&
//         url.pathname.startsWith("/user/")) {

//         const id = url.pathname.split("/")[2];

//         const users = JSON.parse(
//             fs.readFileSync(filePath, "utf8")
//         );

//         // Check if user exists
//         if (!users[id]) {

//             res.writeHead(404, {
//                 "Content-Type": "application/json"
//             });

//             return res.end(JSON.stringify({
//                 message: "User not found."
//             }));
//         }

//         // Return user data
//         res.writeHead(200, {
//             "Content-Type": "application/json"
//         });

//         res.end(JSON.stringify({
//             id: Number(id),
//             ...users[id]
//         }));

//     }

//     else {
//         res.writeHead(404);
//         res.end("Route not found");
//     }

// });

// server.listen(3000, () => {
//     console.log("Server running on port 3000");
// });

