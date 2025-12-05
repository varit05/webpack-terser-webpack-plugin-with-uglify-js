const TerserPlugin = require("terser-webpack-plugin");

module.exports = {
  mode: 'production',
  optimization: {
    minimize: true,
    minimizer: [
        new TerserPlugin({
        minify: TerserPlugin.uglifyJsMinify,
        terserOptions: {
            deadCode: true,
            format: {
            comments: false,
            },
        },
        extractComments: false,
        }),
    ],
  }
}
