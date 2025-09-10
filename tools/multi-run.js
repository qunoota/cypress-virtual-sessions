const { spawn } = require("child_process");

const total = Number(process.argv[2] || 1);
let i = 0;

function runOnce() {
  if (i >= total) {
    console.log(`✅ Done: ${total} separate Cypress runs`);
    process.exit(0);
  }
  i++;

  const RUN_ID = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}_${i}`;
  console.log(`\n▶️  Starting run ${i}/${total}  (RUN_ID=${RUN_ID})`);

  const child = spawn(
    process.platform === "win32" ? "npx.cmd" : "npx",
    [
      "cypress",
      "run",
      "--browser",
      "chrome",
      "--spec",
      "cypress/e2e/virtual_sessions.cy.js",
    ],
    {
      stdio: "inherit",
      env: { ...process.env, RUN_ID }, // unique profile per run in cypress.config.js
    }
  );

  child.on("exit", (code) => {
    if (code !== 0) {
      console.error(`❌ Cypress run ${i} failed with code ${code}`);
      process.exit(code);
    }
    runOnce();
  });
}

runOnce();
