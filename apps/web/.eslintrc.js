const baseConfig = require("@saas-template/config/eslint/next.js");

module.exports = {
  ...baseConfig,
  parserOptions: {
    ...baseConfig.parserOptions,
    project: "./tsconfig.json",
  },
};

