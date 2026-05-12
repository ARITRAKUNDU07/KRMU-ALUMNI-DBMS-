import fs from 'fs';
import crypto from 'crypto';

// Use the same password that was used to encrypt
const password = 'AlumniAdmin2026!'; 
const algorithm = 'aes-256-cbc';
const key = crypto.scryptSync(password, 'salt', 32);

try {
  const data = fs.readFileSync('Personal_Files.enc');
  const iv = data.subarray(0, 16);
  const encrypted = data.subarray(16);
  
  const decipher = crypto.createDecipheriv(algorithm, key, iv);
  let decrypted = decipher.update(encrypted);
  decrypted = Buffer.concat([decrypted, decipher.final()]);
  
  fs.writeFileSync('Personal_Files_Decrypted.zip', decrypted);
  console.log('Successfully decrypted to Personal_Files_Decrypted.zip');
} catch (e) {
  console.error('Decryption failed. Check password or file integrity.', e.message);
}
