// // 1
// const fs = require("fs");
// const http = require("http");

// const PORT = 3000;

// const server = http.createServer((req, res) => {
//   if (req.method === "POST" && req.url === "/user") {
//     let body = "";

//     req.on("data", (chunk) => {
//       body += chunk;
//     });

//     req.on("end", () => {
//       const { name, age , email  } = JSON.parse(body);

//       const users = JSON.parse(fs.readFileSync("users.json", "utf-8"));

//       for (let id in users) {
//         if (users[id].email === email) {
//           return res.end("Email already exists");
//         }
//       }

//       const id = Date.now().toString();

//       users[id] = { name, age ,email,  };

//       fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

//     //   res.writeHead(201, {
//     //     "Content-Type": "application/json",
//     //   });

//       res.end(
//         JSON.stringify({
//           message: "User added successfully",
//           user: users[id],
//         }),
//       );
//     });
//   }
// });

// server.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });
// //=============================================================
// // 2
// // const fs = require("fs");
// // const http = require("http");

// // const PORT = 3000;

// // const server = http.createServer((req, res) => {
// //   if (req.method === "PATCH" && req.url.startsWith("/user/")) {
// //     const id = req.url.split("/")[2];

// //     let body = "";

// //     req.on("data", (chunk) => {
// //       body += chunk;
// //     });

// //     req.on("end", () => {
// //       const users = JSON.parse(fs.readFileSync("users.json", "utf-8"));

// //       if (!users[id]) {
// //         res.writeHead(404);
// //         return res.end("User not found");
// //       }

// //       const data = JSON.parse(body);
// //       let messages = [];

// //       if (data.name !== undefined) {
// //         users[id].name = data.name;
// //         messages.push("Name updated successfully");
// //       }

// //       if (data.age !== undefined) {
// //         users[id].age = data.age;
// //         messages.push("Age updated successfully");
// //       }

// //       if (data.email !== undefined) {
// //         users[id].email = data.email;
// //         messages.push("Email updated successfully");
// //       }

// //       fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

// //       res.writeHead(200, {
// //         "Content-Type": "application/json",
// //       });

// //       // Save changes in JSON file
// //       fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

// //       res.writeHead(200, {
// //         "Content-Type": "application/json",
// //       });

// //       res.end(
// //         JSON.stringify({
// //           message: "User updated successfully",
// //           user: users[id],
// //         }),
// //       );
// //     });
// //   }
// // });
// // server.listen(PORT, () => {
// //   console.log(`server is running on port ${PORT}`);
// // });
// //=============================================================
// // 3
// const fs = require("fs");
// const http = require("http");

// const PORT = 3000;

// const server = http.createServer((req, res) => {
//   if (req.method === "DELETE") {
//     let body = "";

//     req.on("data", (chunk) => {
//       body += chunk;
//     });

//     req.on("end", () => {
//       const users = JSON.parse(fs.readFileSync("users.json", "utf-8"));

//       let id;
//       const urlId = req.url.split("/")[2];
//       if (urlId) {
//         id = urlId;
//       } else {
//         const data = body ? JSON.parse(body) : {};
//         id = data.id;
//       }

//       if (!id) {
//         res.writeHead(400);
//         return res.end("User ID is required");
//       }

//       if (!users[id]) {
//         res.writeHead(404);
//         return res.end("User not found");
//       }

//       delete users[id];

//       fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

//       res.writeHead(200, {
//         "Content-Type": "application/json",
//       });

//       res.end(
//         JSON.stringify({
//           message: "User deleted successfully",
//         }),
//       );
//     });
//   }
// });

// server.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });
// //=============================================================
// // 4
// const fs = require("fs");
// const http = require("http");

// const PORT = 3000;

// const server = http.createServer((req, res) => {
//   if (req.method === "GET") {
//     const users = JSON.parse(fs.readFileSync("users.json", "utf-8"));

//     const url = new URL(req.url, `http://localhost:${PORT}`);

//     const name = url.searchParams.get("name");

//     let foundUser = null;

//     for (let id in users) {
//       if (users[id].name === name) {
//         foundUser = users[id];
//         break;
//       }
//     }

//     if (!foundUser) {
//       res.writeHead(404);
//       return res.end("User not found");
//     }

//     res.writeHead(200, {
//       "Content-Type": "application/json",
//     });

//     res.end(
//       JSON.stringify({
//         message: "User found successfully",
//         user: foundUser,
//       }),
//     );
//   }
// });

// server.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });
// //=============================================================
// // 5
// const fs = require("fs");
// const http = require("http");

// const PORT = 3000;

// const server = http.createServer((req, res) => {

//     if (req.method === "GET" && req.url === "/user") {

//         const users = JSON.parse(
//             fs.readFileSync("users.json", "utf-8")
//         );

//         res.writeHead(200, {
//             "Content-Type": "application/json"
//         });

//         res.end(JSON.stringify({
//             message: "Users retrieved successfully",
//             users: users
//         }));
//     }

// });

// server.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
// });
// //=============================================================
// // 6
// const fs = require("fs");
// const http = require("http");

// const PORT = 3000;

// const server = http.createServer((req, res) => {

//     if (req.method === "GET" && req.url.startsWith("/user/filter")) {

//         const url = new URL(req.url, `http://localhost:${PORT}`);

//         const minAge = Number(url.searchParams.get("age"));

//         const users = JSON.parse(
//             fs.readFileSync("users.json", "utf-8")
//         );

//         let filteredUsers = {};

//         for (let id in users) {
//             if (users[id].age >= minAge) {
//                 filteredUsers[id] = users[id];
//             }
//         }

//         res.writeHead(200, {
//             "Content-Type": "application/json"
//         });

//         res.end(JSON.stringify({
//             message: "Users filtered successfully",
//             users: filteredUsers
//         }));

//     }

// });

// server.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
// });
// //=============================================================
// // 7
// const fs = require("fs");
// const http = require("http");

// const PORT = 3000;

// const server = http.createServer((req, res) => {

//     if (req.method === "GET" && req.url.startsWith("/user/")) {

//         const id = req.url.split("/")[2];

//         const users = JSON.parse(
//             fs.readFileSync("users.json", "utf-8")
//         );

//         if (!users[id]) {
//             res.writeHead(404);
//             return res.end("User not found");
//         }

//         res.writeHead(200, {
//             "Content-Type": "application/json"
//         });

//         res.end(JSON.stringify({
//             message: "User found successfully",
//             user: users[id]
//         }));

//     }

// });

// server.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
// });
// //=============================================================
