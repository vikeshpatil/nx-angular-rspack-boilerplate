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
          base: '../../dist/apps/host/mf2',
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
        styles: ['./src/styles.scss'],
        devServer: {
          port: 4202,
          publicHost: 'http://localhost:4202',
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
      chunkLoadingGlobal: 'webpackChunk_mf2',
      uniqueName: 'mf2',
      devtoolModuleFilenameTemplate(context) {
        return `webpack:///${context.resourcePath}?${context.hash}`;
      },
    },
    resolve: {
      ...baseConfig[0].resolve,
      alias: {
        [path.resolve(__dirname, 'src/environments/environment.ts')]: isProduction? path.resolve(__dirname, 'src/environments/environment.prod.ts') : path.resolve(__dirname, 'src/environments/environment.ts'),
      },
      symlinks: false,
    },
    optimization: {
      removeAvailableModules: isProduction,
      removeEmptyChunks: isProduction,
      splitChunks: isProduction
        ? undefined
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
              port: 4202,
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
