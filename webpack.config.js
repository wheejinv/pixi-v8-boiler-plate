const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
	mode: "development",
	// 에러가 났을 때 콘솔에 원본 파일명과 줄 번호를 보여 준다.
	devtool: "source-map",
	entry: "./src/main.js",
	output: {
		filename: "bundle.js",
		path: path.resolve(__dirname, "dist"),
		clean: true,
	},
	resolve: {
		extensions: [".js"],
	},
	plugins: [
		new HtmlWebpackPlugin({
			template: "./src/index.html",
		}),
	],
	devServer: {
		static: "./dist",
		hot: true,
		open: true,
		port: 3000,
	},
};
