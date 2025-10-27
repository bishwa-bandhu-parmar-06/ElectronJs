console.log("Hello From Index Js");
const electron = require("electron");

const ipc = electron.ipcRenderer;

const asyncBtn = document.getElementById("asyncBtn");
const syncBtn = document.getElementById("syncBtn");
asyncBtn.addEventListener("click", function () {
  console.log("async-message - 01");
  ipc.send("async-message");
  console.log("async-message - 02");
});

syncBtn.addEventListener("click", function () {
  console.log("sync-message - 01");
  const reply = ipc.sendSync("sync-message");
  console.log(reply);
  console.log("sync-message - 02");
});

ipc.on("async-reply", function (event, arg) {
  console.log(arg);
});

// const BrowserWindow = electron.remote.BrowserWindow
// let window = new BrowserWindow()
// window.loadURL("https://github.com")