const fs = require('node:fs');
const path = require('node:path');

const manifestPath = path.resolve(__dirname, '..', 'android', 'app', 'src', 'main', 'AndroidManifest.xml');
if (!fs.existsSync(manifestPath)) {
  throw new Error('AndroidManifest.xml was not generated before media-session setup.');
}

let manifest = fs.readFileSync(manifestPath, 'utf8');
const permission = '<uses-permission android:name="android.permission.FOREGROUND_SERVICE_MEDIA_PLAYBACK" />';
if (!manifest.includes('android.permission.FOREGROUND_SERVICE_MEDIA_PLAYBACK')) {
  const applicationTag = /\s*<application\b/;
  if (!applicationTag.test(manifest)) {
    throw new Error('Could not find the application element in AndroidManifest.xml.');
  }
  manifest = manifest.replace(applicationTag, `\n    ${permission}\n\n    <application`);
  fs.writeFileSync(manifestPath, manifest, 'utf8');
}

console.log('Prepared Android media playback foreground-service permission.');
