const { dependencies } = require("./package.json");

module.exports = {
  name: "coursepage", // 👈 all lowercase
  filename: "remoteEntry.js",
  exposes: {
  "./Courses": "./src/App",
  },
  shared: {
    ...dependencies,
    react: { singleton: true, requiredVersion: dependencies.react },
    "react-dom": { singleton: true, requiredVersion: dependencies["react-dom"] },
  },
};
