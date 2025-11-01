const { build } = require('esbuild')
const chokidar = require('chokidar')
const { createServer } = require('http-server')

function runServer() {
    const server = createServer({
        root: "./public",
        showDir: true,
        autoIndex: false,
        gzip: true,
        brotli: true,
    })
    const PORT = 5173
    server.listen(PORT)
    console.log("Server is listen on port: " + PORT)
}
function runBuild() {
    build({
        entryPoints: ['./src/index.tsx'],
        outfile: './public/bundle.js',
        bundle: true,
        format: 'esm',
        external: ['react', 'react-dom']

    }).catch((err) => {
        console.log(err)
        process.exit(1)
    })
}

chokidar.watch('./src', {
    ignoreInitial: true,
}).on('all', (event, path) => {
    console.log("✓ ", event, path);
    runBuild()
}).on('ready', () => {
    console.log("\n=====================================")
    console.log("➢ 进入监控状态！Waiting for changes...")
    console.log("======================================\n")
    runServer()
    runBuild()
});
