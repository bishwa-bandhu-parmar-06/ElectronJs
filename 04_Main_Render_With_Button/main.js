const { app, BrowserWindow } = require("electron");
const path = require("path");
const url = require("url");

// Add this line 👇
require("@electron/remote/main").initialize();

let winOne, winTwo;

const createWindow = () => {
  winOne = new BrowserWindow({
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      enableRemoteModule: true,
    },
  });

  // Enable remote for this window 👇
  require("@electron/remote/main").enable(winOne.webContents);

  winTwo = new BrowserWindow({
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  winOne.loadFile("one.html");
  winTwo.loadFile("two.html");
};
app.on("ready", createWindow);
