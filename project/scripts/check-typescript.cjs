const ts = require('/opt/nvm/versions/node/v22.16.0/lib/node_modules/typescript/lib/typescript.js')
const fs = require('fs')
const path = require('path')

const root = path.resolve(__dirname, '..')
const files = []

function walk(directory) {
  for (const name of fs.readdirSync(directory)) {
    const full = path.join(directory, name)
    const stat = fs.statSync(full)
    if (stat.isDirectory()) walk(full)
    else if (full.endsWith('.ts') || full.endsWith('.tsx')) files.push(full)
  }
}

for (const directory of ['apps', 'packages', 'services']) {
  walk(path.join(root, directory))
}

let failed = false
for (const file of files) {
  const source = fs.readFileSync(file, 'utf8')
  const options = {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
  }
  if (file.endsWith('.tsx')) options.jsx = ts.JsxEmit.ReactJSX
  const result = ts.transpileModule(source, {
    compilerOptions: options,
    fileName: file,
    reportDiagnostics: true,
  })
  const errors = (result.diagnostics || []).filter(
    diagnostic => diagnostic.category === ts.DiagnosticCategory.Error
  )
  if (errors.length) {
    failed = true
    console.error(file)
    for (const error of errors) {
      console.error(ts.flattenDiagnosticMessageText(error.messageText, '\n'))
    }
  }
}
console.log(`${files.length} TypeScript/TSX files checked.`)
process.exit(failed ? 1 : 0)
