const { app, BrowserWindow, screen, ipcMain } = require("electron");
const path = require("path");
const fs = require("fs");

const SUPPORTED_LANGS = ["tr", "en", "ru"];
const DEFAULT_CONFIG = {
  lang: "tr",
  width: 2560,
  height: 720
};

function getConfigPath() {
  return path.join(app.getPath("userData"), "config.json");
}

function readConfig() {
  const configPath = getConfigPath();
  try {
    if (fs.existsSync(configPath)) {
      const raw = fs.readFileSync(configPath, "utf8");
      const parsed = JSON.parse(raw);
      const lang = SUPPORTED_LANGS.includes(parsed.lang)
        ? parsed.lang
        : DEFAULT_CONFIG.lang;
      return {
        ...DEFAULT_CONFIG,
        ...parsed,
        lang
      };
    }
  } catch (_) {}

  try {
    fs.mkdirSync(path.dirname(configPath), { recursive: true });
    fs.writeFileSync(configPath, JSON.stringify(DEFAULT_CONFIG, null, 2), "utf8");
  } catch (_) {}

  return { ...DEFAULT_CONFIG };
}

function writeConfig(nextPartial) {
  const current = readConfig();
  const lang = SUPPORTED_LANGS.includes(nextPartial?.lang)
    ? nextPartial.lang
    : current.lang;

  const updated = {
    ...current,
    ...nextPartial,
    lang
  };

  const configPath = getConfigPath();
  fs.mkdirSync(path.dirname(configPath), { recursive: true });
  fs.writeFileSync(configPath, JSON.stringify(updated, null, 2), "utf8");
  return updated;
}

ipcMain.handle("config:get", () => {
  return readConfig();
});

ipcMain.handle("config:set", (_event, nextPartial) => {
  return writeConfig(nextPartial || {});
});

function createBoardWindow() {
  const cfg = readConfig();
  const displays = screen.getAllDisplays();
  const targetDisplay =
    displays.find(
      (d) => d.bounds.width === cfg.width && d.bounds.height === cfg.height
    ) ||
    displays.find((d) => d.bounds.width === 2560 && d.bounds.height === 720) ||
    screen.getPrimaryDisplay();

  const iconPath = path.join(__dirname, "build", "icon.ico");
  const windowOptions = {
    x: targetDisplay.bounds.x,
    y: targetDisplay.bounds.y,
    width: targetDisplay.bounds.width,
    height: targetDisplay.bounds.height,
    frame: false,
    resizable: false,
    backgroundColor: "#0b0c10",
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      preload: path.join(__dirname, "preload.js")
    }
  };

  if (fs.existsSync(iconPath)) {
    windowOptions.icon = iconPath;
  }

  const win = new BrowserWindow(windowOptions);
  win.loadFile(path.join(__dirname, "ui", "index.html"));
}

app.whenReady().then(() => {
  createBoardWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createBoardWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});