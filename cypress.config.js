const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://my-fashion-wardrobe.web.app",
    defaultCommandTimeout: 15000,
    pageLoadTimeout: 120000,          
    chromeWebSecurity: false,       
    setupNodeEvents(on, config) {
      on("before:browser:launch", (browser, launchOptions) => {
        if (browser.family === "chromium") {
          const os = require("os");
          const path = require("path");
          const runId = process.env.RUN_ID || `${Date.now()}_${Math.random().toString(36).slice(2,7)}`;
          const profileDir = path.join(os.tmpdir(), `cypress-profile-${runId}`);

          launchOptions.args.push(
            "--incognito",
            `--user-data-dir=${profileDir}`,
            "--disable-cache"
          );
          return launchOptions;
        }
        return launchOptions;
      })
      return config;
    },
  },
  viewportWidth: 1366,
  viewportHeight: 768,
})
