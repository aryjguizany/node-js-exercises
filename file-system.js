// file-system.js
const fs = require("fs");

// 1. Create a file named "welcome.txt" containing "Hello Node"
fs.writeFileSync("welcome.txt", "Hello Node", "utf8");
console.log("welcome.txt has been created");

// 2. Read the file content and print it to the console
const data = fs.readFileSync("welcome.txt", "utf8");
console.log("File content:", data);
