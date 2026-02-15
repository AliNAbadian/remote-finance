const path = require('path');
const { rspack } = require('@rspack/core');
const ReactRefreshPlugin = require('@rspack/plugin-react-refresh');

const isProduction = process.env.NODE_ENV === 'production';

/** @type {import('@rspack/core').Configuration} */
module.exports = {
  entry: './src/bootstrap.tsx',
  context: __dirname,
  output: {
    uniqueName: 'remote_finance',
    publicPath: 'auto',
    clean: true,
  },
  resolve: {
    extensions: ['.ts', '.tsx', '.js', '.jsx'],
  },
  module: {
    rules: [
      {
        test: /\.(tsx?|jsx?)$/,
        include: path.resolve(__dirname, 'src'),
        use: {
          loader: 'builtin:swc-loader',
          options: {
            jsc: {
              parser: {
                syntax: 'typescript',
                tsx: true,
              },
              transform: {
                react: {
                  runtime: 'automatic',
                  refresh: !isProduction,
                },
              },
            },
          },
        },
      },
    ],
  },
  plugins: [
    new rspack.HtmlRspackPlugin({
      template: './public/index.html',
      excludeChunks: ['remote_finance'],
    }),
    new rspack.container.ModuleFederationPlugin({
      name: 'remote_finance',
      filename: 'remoteEntry.js',
      exposes: {
        './FinanceApp': './src/App.tsx',
      },
      shared: {
        react: { singleton: true, requiredVersion: false, eager:true },
        'react-dom': { singleton: true, requiredVersion: false, eager:true },
        'react-router-dom': { singleton: true, requiredVersion: false, eager:true },
      },
    }),
    !isProduction && new ReactRefreshPlugin(),
  ].filter(Boolean),
  devServer: {
    port: 3002,
    hot: true,
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
  },
};
