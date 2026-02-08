const path = require('path');
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

const projectRoot = __dirname;
const srcDir = path.resolve(projectRoot, 'src');

const config = {
  projectRoot,
  watchFolders: [projectRoot],
  resolver: {
    extraNodeModules: new Proxy(
      {},
      {
        get: (target, name) => {
          if (name === 'src') {
            return srcDir;
          }
          return null;
        },
      }
    ),
    sourceExts: ['jsx', 'js', 'json', 'ts', 'tsx'],
  },

  transformer: {
    getTransformOptions: async () => ({
      transform: {
        experimentalImportSupport: false,
        inlineRequires: true,
      },
    }),
  },
};

module.exports = mergeConfig(getDefaultConfig(projectRoot), config);
