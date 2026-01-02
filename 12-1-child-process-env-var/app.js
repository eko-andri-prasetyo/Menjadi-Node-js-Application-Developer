const { spawn } = require('child_process');
const { join } = require('path');

function main(myEnvVar) {
  const child = spawn(process.execPath, [join(__dirname, 'run-me.js')], {
    env: {
      MY_ENV_VAR: myEnvVar, // ✅ hanya satu env var
    },
    stdio: 'inherit',
  });

  child.on('exit', (code) => {
    process.exit(code);
  });

  return child; // ✅ wajib return child process
}

module.exports = main;
