console.log("Hello From One");

const { BrowserWindow } = require("@electron/remote");

const newWindowBtn = document.getElementById("newWindowBtn");
newWindowBtn.addEventListener("click", () => {
  const winThree = new BrowserWindow({
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  winThree.loadFile("three.html");
  winThree.webContents.openDevTools();
});
