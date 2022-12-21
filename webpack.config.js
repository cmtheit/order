module.exports = {
    entry: {
        order: "./src/main.ts"
    },
    output: {
        filename: "[name].js"
    },
    module: {
        rules: [{
            test: /\.ts$/,
            use: ['ts-loader']
        }]
    },
    resolve: {
        extensions: ['.ts', ".js"]
    },
    target: "node",
    mode: "production",

}