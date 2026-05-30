import fs from 'fs';
try {
  const stats = fs.statSync('public/thodi_der.mp3');
  console.log(`File size: ${stats.size} bytes`);
} catch (e) {
  console.log('Error checking file size:', e.message);
}
