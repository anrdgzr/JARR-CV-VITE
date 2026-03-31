const fs = require('fs');
const path = require('path');

const loaderPath = path.join(__dirname, '../node_modules/@splinetool/loader/build/SplineLoader.js');

if (fs.existsSync(loaderPath)) {
  let c = fs.readFileSync(loaderPath, 'utf8');
  c = c.replace(/mergeBufferGeometries/g, 'mergeGeometries')
       .replace(/sRGBEncoding/g, 'SRGBColorSpace')
       .replace(/LinearEncoding/g, 'LinearSRGBColorSpace')
       .replace(/WebGLMultipleRenderTargets/g, 'WebGLRenderTarget');
  fs.writeFileSync(loaderPath, c);
  console.log('Successfully patched @splinetool/loader for three.js compatibility.');
} else {
  console.log('Skipping patch, @splinetool/loader not found.');
}
