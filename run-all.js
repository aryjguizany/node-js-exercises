const { exec } = require("child_process");

const files = [
  "hello-world.js",
  "file-system.js",
  "password-generator.js",
  "email-sender.js",
];

files.forEach((file) => {
  console.log(`\n=== Running ${file} ===`);
  const process = exec(`node ${file}`);

  process.stdout.on("data", (data) => {
    console.log(data);
  });

  process.stderr.on("data", (err) => {
    console.error(err);
  });
});
