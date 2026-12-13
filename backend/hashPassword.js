const bcrypt = require("bcryptjs");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter the Athletics Department password: ", async (password) => {
    const hashedPassword = await bcrypt.hash(password, 12);

    console.log("\nPassword hash:");
    console.log(hashedPassword);

    rl.close();
});