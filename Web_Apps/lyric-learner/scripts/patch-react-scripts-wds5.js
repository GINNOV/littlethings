// react-scripts 5.0.1 configures webpack-dev-server 4 (https, onBeforeSetupMiddleware,
// onAfterSetupMiddleware). webpack-dev-server 5 removed those options, so `npm start`
// fails with "Invalid options object". This maps the CRA config to the v5 API.
// Runs on postinstall; does nothing if react-scripts is absent or already patched.
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'node_modules', 'react-scripts', 'config', 'webpackDevServer.config.js');
if (!fs.existsSync(file)) process.exit(0);
let src = fs.readFileSync(file, 'utf8');
if (src.includes('setupMiddlewares(middlewares, devServer)')) process.exit(0);

const httpsOld = '    https: getHttpsConfig(),';
const httpsNew = `    server: (() => {
      const httpsConfig = getHttpsConfig();
      if (!httpsConfig) return 'http';
      return httpsConfig === true ? 'https' : { type: 'https', options: httpsConfig };
    })(),`;

const beforeOld = `    onBeforeSetupMiddleware(devServer) {
      // Keep \`evalSourceMapMiddleware\`
      // middlewares before \`redirectServedPath\` otherwise will not have any effect
      // This lets us fetch source contents from webpack for the error overlay
      devServer.app.use(evalSourceMapMiddleware(devServer));

      if (fs.existsSync(paths.proxySetup)) {
        // This registers user provided middleware for proxy reasons
        require(paths.proxySetup)(devServer.app);
      }
    },`;
const beforeNew = `    setupMiddlewares(middlewares, devServer) {
      // was onBeforeSetupMiddleware (webpack-dev-server 4)
      devServer.app.use(evalSourceMapMiddleware(devServer));

      if (fs.existsSync(paths.proxySetup)) {
        require(paths.proxySetup)(devServer.app);
      }

      // was onAfterSetupMiddleware (webpack-dev-server 4)
      middlewares.push(
        {
          name: 'cra-redirect-served-path',
          middleware: redirectServedPath(paths.publicUrlOrPath),
        },
        {
          name: 'cra-noop-service-worker',
          middleware: noopServiceWorkerMiddleware(paths.publicUrlOrPath),
        }
      );
      return middlewares;
    },`;

const afterRe = /\n    onAfterSetupMiddleware\(devServer\) \{[\s\S]*?\n    \},/;

if (!src.includes(httpsOld) || !src.includes(beforeOld) || !afterRe.test(src)) {
  console.warn('patch-react-scripts-wds5: unexpected react-scripts config, not patched');
  process.exit(0);
}
src = src.replace(httpsOld, httpsNew).replace(beforeOld, beforeNew).replace(afterRe, '');
fs.writeFileSync(file, src);
console.log('patch-react-scripts-wds5: patched react-scripts for webpack-dev-server 5');
