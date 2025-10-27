console.log("Hello From Electron! 👋");
const { app, BrowserWindow } = require("electron");
const createWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
  });
  win.webContents.openDevTools();
  win.loadFile("index.html");
};

app.whenReady().then(() => {
  createWindow();

  //   ye line macos me work karta hai
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// ye window and linux k liye hai
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
