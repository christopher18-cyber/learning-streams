const fs = require("fs")
const crypto = require("crypto")

console.log("1. Start the program");

setTimeout(() => {
    console.log("2. set timeout");
}, 0)

setTimeout(() => {
    console.log("3. set timeout");
}, 0)

setImmediate(() => {
    console.log("4. setimmediate function");
})

Promise.resolve().then(() => {
    console.log("5. promises resolved.");

})


process.nextTick(() => {
    console.log("6. process.nexttick called (microtask).");

})

fs.readFile(__filename, () => {
    console.log("7");

})

crypto.pbkdf2("secret", "salt", 10000, 64, "shaKey", (err, key) => {
    if (err) throw err
    console.log("8. CPU intensive task.");

})

console.log("9. ends");
