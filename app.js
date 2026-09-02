// app.js
// Demonstrates importing and reusing the custom isEven and logger modules

const isEven = require("./modules/isEven");
const { log } = require("./modules/logger");

log("Starting module reusability demo...");

const numbers = [3, 4, 7, 10, 15, 22];

numbers.forEach((num) => {
  if (isEven(num)) {
    log(`${num} is Even`);
  } else {
    log(`${num} is Odd`);
  }
});

log("Module reusability demo finished.");
