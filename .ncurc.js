module.exports = {
  upgrade: true,
  reject: [
    "framer-motion",
    "firebase",
    "@mdx-js/react",
    "graphql", // depends on gatsby support for v16,
    "react-notifications-component", // v4 does not seem to have any changes?
    // Minor dev dependencies
    "globby",
    "boxen",
    "chalk",
    "imagemin-svgo",
    "pngquant-bin",
    "popmotion",
    "filesize",
    "@mui/lab" // need to migrate date pickers
  ]
};
