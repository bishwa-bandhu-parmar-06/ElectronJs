const fs = require("fs");
const path = require("path");

const btnCreate = document.getElementById("btnCreate");
const btnRead = document.getElementById("btnRead");
const btnDelete = document.getElementById("btnDelete");
const fileName = document.getElementById("fileName");
const fileContents = document.getElementById("fileContents");

let pathName = path.join(__dirname, "Files");

btnCreate.addEventListener("click", function () {
  let file = path.join(pathName, fileName.value);
  let content = fileContents.value;
  fs.writeFile(file, content, function (err) {
    if (err) {
      return console.log("Error : ", err);
    }
    console.log("The File Was Created.");
  });
});

btnRead.addEventListener("click", function () {
  let file = path.join(pathName, fileName.value);
  fs.readFile(file, function (err, data) {
    if (err) {
      return console.log("Error : ", err);
    }
    fileContents.value = data;
    console.log("The File Was Read.");
  });
});

btnDelete.addEventListener("click", function () {
  let file = path.join(pathName, fileName.value);
  fs.unlink(file, function (err, data) {
    if (err) {
      return console.log("Error : ", err);
    }
    fileContents.value = " ";
    fileName.value = " ";
    console.log("The File Was Deleted.");
  });
});
