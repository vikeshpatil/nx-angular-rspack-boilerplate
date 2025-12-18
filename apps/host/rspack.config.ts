import { createConfig } from '@nx/angular-rspack';
import webpackMerge from 'webpack-merge';
import { Plugins, rspack, RspackOptions } from '@rspack/core';
import {
  NxModuleFederationDevServerPlugin,
  NxModuleFederationPlugin,
  withModuleFederation,
} from '@nx/module-federation/angular';
import config from './module-federation.config';
import * as path from 'node:path';

const createRspackConfig = async () => {
  const isProduction = process.env.NODE_ENV === 'production';

  const baseConfig = await createConfig(
    {
      options: {
        root: __dirname,
        outputPath: {
          base: '../../dist/apps/host',
          browser: '.',
        },
        index: './src/index.html',
        browser: './src/main.ts',
        polyfills: ['zone.js'],
        tsConfig: './tsconfig.app.json',
        inlineStyleLanguage: 'scss',
        assets: [
          {
            glob: '**/*',
            input: './public',
          },
        ],
        styles: [
          '../../node_modules/@angular/material/prebuilt-themes/indigo-pink.css',
          './src/styles.scss',
          '../../libs/styles/src/lib/styles.scss',
        ],
        devServer: {
          port: 4200,
          publicHost: 'http://localhost:4200',
          proxyConfig: './proxy.config.json',
        },
      },
    },
    {
      production: {
        options: {
          budgets: [
            {
              type: 'initial',
              maximumWarning: '500kb',
              maximumError: '1mb',
            },
            {
              type: 'anyComponentStyle',
              maximumWarning: '4kb',
              maximumError: '8kb',
            },
          ],
          outputHashing: 'all',
          devServer: {},
        },
      },

      development: {
        options: {
          optimization: false,
          vendorChunk: true,
          extractLicenses: false,
          sourceMap: true,
          namedChunks: true,
          devServer: { hmr: false, liveReload: true },
        },
      },
    }
  );

  const plugins: Plugins = [];

  let moduleFederationConfig = {};
  if (isProduction) {
    plugins.push(
      new rspack.LightningCssMinimizerRspackPlugin(),
      new rspack.SwcJsMinimizerRspackPlugin({})
    );
    moduleFederationConfig = await withModuleFederation(config, { dts: false });
  } else {
    plugins.push(
      new NxModuleFederationPlugin({ config }, { dts: false }),
      new NxModuleFederationDevServerPlugin({ config })
    );
  }

  const rspackOptions: RspackOptions = {
    cache: true,
    devtool: isProduction ? false : 'eval-cheap-module-source-map',
    output: {
      ...baseConfig[0].output,
      publicPath: 'auto',
      chunkLoadingGlobal: 'webpackChunk_host',
      uniqueName: 'host',
      devtoolModuleFilenameTemplate(context) {
        return `webpack:///${context.resourcePath}?${context.hash}`;
      },
    },
    resolve: {
      ...baseConfig[0].resolve,
      alias: {
        [path.resolve(__dirname, 'src/environments/environment.ts')]:
          isProduction
            ? path.resolve(__dirname, 'src/environments/environment.prod.ts')
            : path.resolve(__dirname, 'src/environments/environment.ts'),
      },
      symlinks: false,
    },
    optimization: {
      removeAvailableModules: isProduction,
      removeEmptyChunks: isProduction,
      splitChunks: isProduction
        ? {
            chunks: 'async',
            minChunks: 1,
            minSize: 20000,
            maxAsyncRequests: 30,
            maxInitialRequests: 30,
            cacheGroups: {
              defaultVendors: {
                test: /[\\/]node_modules[\\/]/,
                priority: -10,
                reuseExistingChunk: true,
              },
              default: {
                minChunks: 2,
                priority: -20,
                reuseExistingChunk: true,
              },
            },
          }
        : false,
      minimize: isProduction,
    },
    plugins: plugins,
    watchOptions: {
      ignored: /node_modules/,
      poll: false,
      aggregateTimeout: 2000,
      followSymlinks: false,
    },
    devServer: isProduction
      ? undefined
      : {
          historyApiFallback: true,
          client: {
            overlay: {
              errors: true,
              warnings: false,
            },
            webSocketURL: {
              hostname: 'localhost',
              protocol: 'ws',
              port: 4200,
            },
          },
          compress: true,
          static: {
            directory: path.join(__dirname, 'public'),
            watch: {
              ignored: /node_modules/,
            },
          },
        },
    ...moduleFederationConfig,
  };

  return webpackMerge(baseConfig[0], rspackOptions);
};

export default createRspackConfig;
