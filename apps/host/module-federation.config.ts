import { ModuleFederationConfig } from '@nx/module-federation';

const BOOTSTRAP_DEPS = new Set([
  '@angular/core',
  '@angular/common',
  '@angular/router',
  '@angular/platform-browser',
  '@angular/platform-browser-dynamic',
  '@angular/forms',
  '@angular/common/http',
]);

const config: ModuleFederationConfig = {
  name: 'host',
  /**
   * To use a remote that does not exist in your current Nx Workspace
   * You can use the tuple-syntax to define your remote
   *
   * remotes: [['my-external-remote', 'https://nx-angular-remote.netlify.app']]
   *
   * You _may_ need to add a `remotes.d.ts` file to your `src/` folder declaring the external remote for tsc, with the
   * following content:
   *
   * declare module 'my-external-remote';
   *
   */
  remotes: ['mf1', 'mf2'],
  shared: (libraryName, sharedConfig) => {
    if (
      [
        ...BOOTSTRAP_DEPS,
        '@common/services',
        '@common/utils',
        '@common/interfaces',
        '@common/constants',
        'rxjs',
        'lodash-es',
        'moments',
      ].includes(libraryName)
    ) {
      return {
        singleton: true,
        strictVersion: false,
        requiredVersion: false,
        eager: true,
      };
    }

    return sharedConfig;
  },
};

/**
 * Nx requires a default export of the config to allow correct resolution of the module federation graph.
 **/
export default config;
