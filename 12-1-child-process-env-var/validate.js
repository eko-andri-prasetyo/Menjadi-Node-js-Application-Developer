const { spawnSync } = require('child_process');
const { join } = require('path');
const main = require('./app');

(() => {
  try {
    const myEnvVar = 'dicoding';

    const { status, stdout } = spawnSync(process.execPath, ['-e', \`
      const main = require("./app");
      main("${myEnvVar}");
    \`], {
      cwd: __dirname,
      encoding: 'utf-8',
    });

    if (!stdout.includes(myEnvVar)) {
      throw new Error('MY_ENV_VAR tidak ditemukan di output.');
    }

    console.log('passed!');
  } catch (error) {
    console.log(error.message);
  }
})();
