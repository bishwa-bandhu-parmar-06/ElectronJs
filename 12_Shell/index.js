const openBtn = document.getElementById("openBtn");

const shell = require("electron").shell;

openBtn.addEventListener("click", function (event) {
  shell.showItemInFolder("E:\\Movies\\demo.txt");
  shell.openItem("E:\\Movies\\dd.jpg");
  shell.openExternal("https://electron.atom.io");
});
