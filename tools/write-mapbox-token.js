const fs = require('fs');
const path = require('path');

const envFile = path.join(__dirname, '..', '.env');
const generatedFile = path.join(
  __dirname,
  '..',
  'app',
  'core',
  'map',
  'mapbox-token.generated.js',
);

function readDotEnvValue(contents, key) {
  const line = contents
    .split(/\r?\n/)
    .find((entry) => entry.trim().startsWith(`${key}=`));

  return line
    ? line.slice(line.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')
    : '';
}

let token = process.env.mapboxToken || process.env.MAPBOX_TOKEN || '';
if (!token && fs.existsSync(envFile)) {
  const contents = fs.readFileSync(envFile, 'utf8');
  token = readDotEnvValue(contents, 'mapboxToken')
    || readDotEnvValue(contents, 'MAPBOX_TOKEN');
}

if (!token) {
  throw new Error(
    'Missing mapboxToken. Set it in the environment or in the local .env file.',
  );
}

fs.writeFileSync(generatedFile, `module.exports = ${JSON.stringify(token)};\n`);
