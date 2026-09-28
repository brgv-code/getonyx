const baseConfig = require("@getonyx/config/eslint/next.js");

module.exports = {
  ...baseConfig,
  parserOptions: {
    ...baseConfig.parserOptions,
    project: "./tsconfig.json",
  },
};

