import { mkdir, copyFile } from 'node:fs/promises';
// Keep the original files (especially timer.html) as the source of truth.
await mkdir('public', { recursive: true });
for (const file of ['timer.html','icon.png','header.html','footer.html','header.css','footer.css','main.css','form.css']) {
  await copyFile(file, 'public/' + file);
}
