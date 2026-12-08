const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');

// Check MedicalEscortService.jsx
const mesPath = path.join(rootDir, 'src/pages/MedicalEscortService.jsx');
if (fs.existsSync(mesPath)) {
  const content = fs.readFileSync(mesPath, 'utf8');
  console.log('--- MedicalEscortService.jsx ---');
  content.split('\n').forEach((line, i) => {
    if (/390|490|690|790|giá|bảng giá|pricing|price/i.test(line)) {
      console.log(`${i + 1}: ${line}`);
    }
  });
}

// Check LandingPage.jsx
const lpPath = path.join(rootDir, 'src/pages/LandingPage.jsx');
if (fs.existsSync(lpPath)) {
  const content = fs.readFileSync(lpPath, 'utf8');
  console.log('\n--- LandingPage.jsx ---');
  content.split('\n').forEach((line, i) => {
    if (/390|490|bảng giá|đồng hành đi khám/i.test(line)) {
      console.log(`${i + 1}: ${line}`);
    }
  });
}

// Check AboutUs.jsx
const auPath = path.join(rootDir, 'src/pages/AboutUs.jsx');
if (fs.existsSync(auPath)) {
  const content = fs.readFileSync(auPath, 'utf8');
  console.log('\n--- AboutUs.jsx ---');
  content.split('\n').forEach((line, i) => {
    if (/390|490/i.test(line)) {
      console.log(`${i + 1}: ${line}`);
    }
  });
}
