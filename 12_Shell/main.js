console.log("Main Process Working....");
const electron = require("electron");
const { app, BrowserWindow } = require("electron");

const path = require("path");
const url = require("url");

const Menu = electron.Menu;
const menuItem = electron.MenuItem;
const globalShortcut = electron.globalShortcut;

let win;

function createWindow() {
  win = new BrowserWindow({
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false, // allow direct require in renderer
    },
    width: 800,
    height: 600,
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
      submenu: [
        {
          label: "About Electron",
          click: function () {
            electron.shell.openExternal("https://electron.atom.io");
          },
          accelerator: "CmdOrCtrl + Shift + H",
        },
      ],
    },
  ];
  const manu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(manu);

  const ctxMenu = new Menu();
  ctxMenu.append(
    new menuItem({
      label: "Hello",
      click: function () {
        console.log("Context Menu Item is Clicked");
      },
    })
  );
  ctxMenu.append(
    new menuItem({
      role: "selectall",
    })
  );
  win.webContents.on("context-menu", function (e, params) {
    ctxMenu.popup(win, params.x, params.y);
  });

  globalShortcut.register("Alt + 1", function () {
    win.show();
  });
});

app.on("will-quit", function () {
  globalShortcut.unregisterAll();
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
