console.log("Main Process Working....");

const { app, BrowserWindow } = require("electron");

const path = require("path");
const url = require("url");

let win, dimWindow, colorWindow, framelessWind;
let childWind, parentWind;
function createWindow() {
  //   win = new BrowserWindow();
  //   dimWindow = new BrowserWindow({ width: 400, height: 400, maxHeight: 600, maxWidth: 600 });

  //   colorWindow = new BrowserWindow({backgroundColor: "#000"})

  //   framelessWind = new BrowserWindow({
  //     backgroundColor: "#000", frame: false
  //   })

  parentWind = new BrowserWindow({ title: "Parent" });
  childWind = new BrowserWindow({
    show: false,
    parent: parentWind,
    modal: true,
    title: "child",
  });

  childWind.loadURL("https://github.com");
  childWind.once("ready-to-show", () => {
    childWind.show();
  });
}

app.whenReady().then(() => {
  createWindow();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
