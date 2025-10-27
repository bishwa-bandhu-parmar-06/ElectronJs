console.log("Main Process Working....");
const electron = require("electron");
const { app, BrowserWindow } = require("electron");

const path = require("path");
const url = require("url");

const Menu = electron.Menu;
let win;

function createWindow() {
  win = new BrowserWindow({ width: 800, height: 600 });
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

app.on("ready", function () {
  createWindow();
  const template = [
    {
      label: "Edit",
      submenu: [
        { role: "undo" },
        { role: "redo" },
        { type: "separator" },
        { role: "cut" },
        { role: "copy" },
        { role: "paste" },
        { role: "pasteandmatchstyle" },
        { role: "delete" },
        { role: "selectall" },
      ],
    },
    {
      label: "demo",
      submenu: [
        {
          label: "subMenu - 01",
          click: function () {
            console.log("Clicked Submenu - 1");
          },
        },
        { type: "separator" },
        { label: "subMenu - 02" },
        { type: "separator" },
        { label: "subMenu - 03" },
      ],
    },
    {
      label: "Help",
      click: function () {
        electron.shell.openExternal("https://electron.atom.io");
      },
    },
  ];
  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("activate", () => {
  if (win == null) {
    createWindow();
  }
});
