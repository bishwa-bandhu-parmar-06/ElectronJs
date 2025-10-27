console.log("Main Process Working....");

const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const electron = require("electron");
const ipc = electron.ipcMain;
const dialog = electron.dialog;

const url = require("url");

let win;

function createWindow() {
  win = new BrowserWindow({
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
    // height: 400,
    // width: 500,
  });
  win.loadURL(
    url.format({
      pathname: path.join(__dirname, "index.html"),
      protocol: "file",
      slashes: true,
    })
  );

  win.on("closed", () => {
    win = null;
  });
}

ipc.on("async-message", function(event) {
  event.sender.send("async-reply", "Main process Open The Error Dialog");
});

ipc.on("sync-message", function (event) {
  event.returnValue = "sync-reply";
});

app.on("ready", createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
