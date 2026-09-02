// fileManager.js
// A simple file manager using Node's core fs module.
// Demonstrates Create, Read, Update, and Delete (CRUD) operations on a text file.
// Run with: node fileManager.js

const fs = require("fs");
const { log } = require("./modules/logger");

const filePath = "./test.txt";

// 1. CREATE FILE
function createFile() {
  log("Creating File...");
  fs.writeFile(filePath, "Hello Node.js", (err) => {
    if (err) {
      console.error("Error creating file:", err.message);
      return;
    }
    log("File Created");
    readFile();
  });
}

// 2. READ FILE
function readFile() {
  log("Reading File");
  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
      console.error("Error reading file:", err.message);
      return;
    }
    console.log(data);
    updateFile();
  });
}

// 3. UPDATE FILE (append content)
function updateFile() {
  fs.appendFile(filePath, "\nLearning FS Module", (err) => {
    if (err) {
      console.error("Error updating file:", err.message);
      return;
    }
    log("File Updated");

    // read again to show the updated content
    fs.readFile(filePath, "utf8", (err, data) => {
      if (err) {
        console.error("Error reading updated file:", err.message);
        return;
      }
      console.log(data);
      deleteFile();
    });
  });
}

// 4. DELETE FILE
function deleteFile() {
  fs.unlink(filePath, (err) => {
    if (err) {
      // Gracefully handle a missing file
      if (err.code === "ENOENT") {
        console.error("Delete failed: file does not exist.");
      } else {
        console.error("Error deleting file:", err.message);
      }
      return;
    }
    log("File Deleted");
  });
}

// Kick off the demo chain
createFile();
