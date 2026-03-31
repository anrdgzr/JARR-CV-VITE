import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

function splineLoaderFix() {
  return {
    name: 'spline-loader-fix',
    transform(code, id) {
      if (id.includes('@splinetool/loader')) {
        let newCode = code.replace(/mergeBufferGeometries/g, 'mergeGeometries');
        newCode = newCode.replace(/sRGBEncoding/g, 'SRGBColorSpace');
        newCode = newCode.replace(/LinearEncoding/g, 'LinearSRGBColorSpace');
        return newCode;
      }
    }
  }
}

export default defineConfig({
  plugins: [react(), splineLoaderFix()],
})
