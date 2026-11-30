"use strict";
// Canonical preview configuration. Version and entry point come from package.json.
const pkg = require("./package.json");
const match = /^\d+\.\d+\.\d+-preview\.(\d+(?:\.\d+)*)$/.exec(pkg.version);
const stable = /^\d+\.\d+\.\d+$/.test(pkg.version);
if (!match && !stable) throw new Error("Expected a stable or preview semantic version in package.json.");
if (pkg.main !== "desktop/main-next43.cjs") throw new Error("Unexpected preview entry point. Review the release configuration before building.");
const preview = match?.[1];
module.exports = {
  appId: "br.com.mop.preview94.homologacao",
  productName: "MOP Homologacao",
  directories: { output: stable ? "dist-release-" + pkg.version : "dist-ui-next-" + preview.replaceAll(".", "-") },
  files: ["ui-next/dist/**/*", "desktop/**/*", "src/**/*.js", "assets/**/*", "package.json"],
  asar: true,
  win: {
    icon: "assets/icon.ico",
    target: [{ target: "nsis", arch: ["x64"] }],
    artifactName: stable ? "MOP-Instalador-" + pkg.version + ".exe" : "MOP-Preview" + preview + "-Instalador.exe",
  },
  nsis: {
    oneClick: false,
    perMachine: false,
    allowToChangeInstallationDirectory: true,
    createDesktopShortcut: true,
    shortcutName: "MOP Homologacao",
    deleteAppDataOnUninstall: false,
    installerLanguages: ["pt_BR"],
    language: "1046",
  },
  portable: { artifactName: stable ? "MOP-Portable-" + pkg.version + ".exe" : "MOP-Preview" + preview + "-Portable.exe" },
  publish: [{ provider: "github", owner: "NOXUZ-CySec", repo: "MOP", releaseType: stable ? "release" : "prerelease" }],
  extraMetadata: { main: pkg.main, version: pkg.version },
  compression: "normal",
};
