// password-generator.js
const generatePassword = require("generate-password");

// Function to create a random password
function createPassword() {
  const password = generatePassword.generate({
    length: 12,
    numbers: true,
    symbols: true,
    uppercase: true,
    lowercase: true,
    strict: true,
  });
  console.log("Generated password:", password);
}

// Generate one password
createPassword();
