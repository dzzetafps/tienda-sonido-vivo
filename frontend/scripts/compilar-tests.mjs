import { readdirSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { build, transform } from 'esbuild'
import istanbul from 'istanbul-lib-instrument'

const frontend = fileURLToPath(new URL('../', import.meta.url))
const carpetaTests = fileURLToPath(new URL('../tests/', import.meta.url))
const carpetaSrc = fileURLToPath(new URL('../src/', import.meta.url))
const instrumentador = istanbul.createInstrumenter({ esModules: true })

const cobertura = {
  name: 'cobertura',
  setup(compilador) {
    compilador.onLoad({ filter: /\.(ts|tsx|js)$/ }, async ({ path: archivo }) => {
      const relativo = path.relative(carpetaSrc, archivo)
      if (relativo.startsWith('..') || path.isAbsolute(relativo)) return undefined

      const fuente = await readFile(archivo, 'utf8')
      const { code } = await transform(fuente, {
        loader: path.extname(archivo).slice(1),
        jsx: 'automatic',
        format: 'esm',
        target: 'es2023',
        sourcefile: archivo,
      })

      return {
        contents: instrumentador.instrumentSync(code, archivo),
        loader: 'js',
        resolveDir: path.dirname(archivo),
      }
    })
  },
}

const archivos = readdirSync(carpetaTests, { recursive: true })
  .filter((archivo) => /\.spec\.tsx?$/.test(archivo))
  .map((archivo) => './tests/' + archivo.replaceAll('\\', '/'))
  .sort()

if (archivos.length === 0) throw new Error('No se encontraron archivos .spec.ts o .spec.tsx en tests/.')

// Una entrada compartida: agregar nuevos specs no requiere editar este script.
const imports = ['./tests/setup.ts', ...archivos]
  .map((archivo) => `import ${JSON.stringify(archivo)}`)
  .join('\n')

await build({
  absWorkingDir: frontend,
  stdin: { contents: imports, resolveDir: frontend, sourcefile: 'tests-entry.ts', loader: 'ts' },
  outfile: '.karma/tests.bundle.js',
  bundle: true,
  platform: 'browser',
  format: 'iife',
  jsx: 'automatic',
  target: 'es2023',
  sourcemap: 'inline',
  define: { 'process.env.NODE_ENV': '"development"', 'import.meta.env': '{"DEV":false}' },
  logLevel: 'info',
  plugins: [cobertura],
})
