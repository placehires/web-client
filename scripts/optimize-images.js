const { performance } = require("perf_hooks");
const fs = require("fs");
const filesize = require("filesize");
const globby = require("globby");
const boxen = require("boxen");
const { red, green, bold } = require("chalk");
const { table, getBorderCharacters } = require("table");
const imagemin = require("imagemin-keep-folder");
const gifsicle = require("imagemin-gifsicle");
const optipng = require("imagemin-optipng");
const pngquant = require("imagemin-pngquant");
const svgo = require("imagemin-svgo");
const jpegtran = require("imagemin-jpegtran");

const ASSET_DIRS = ["src/assets", "static/uploads"];

(async () => {
  const t0 = performance.now();
  const files = {};
  const globs = ASSET_DIRS.map((ASSET_DIR) => `${ASSET_DIR}/**/*.{gif,jpg,jpeg,png,svg}`);
  const paths = await globby(globs);
  paths.map((path) => {
    const stats = fs.statSync(path);

    files[path] = {
      pre: stats.size
    };

    return null;
  });

  const optimizedFiles = await imagemin(globs, {
    plugins: [gifsicle(), optipng(), pngquant(), svgo(), jpegtran()]
  });

  optimizedFiles.map((file) => {
    const { path } = file;
    const stats = fs.statSync(path);

    files[path].post = stats.size;
    files[path].diff = files[path].pre - files[path].post;

    return null;
  });

  const totalSaved = Object.keys(files).reduce((total, filename) => {
    return files[filename].diff + total;
  }, 0);

  ASSET_DIRS.forEach((ASSET_DIR) => {
    const formattedData = Object.keys(files).reduce((prev, filename) => {
      if (filename.startsWith(ASSET_DIR)) {
        prev.push([
          filename.replace(ASSET_DIR, ""),
          red(filesize(files[filename].pre)),
          green(filesize(files[filename].post)),
          green.bold(filesize(files[filename].diff))
        ]);
      }
      return prev;
    }, []);

    const data = [
      [bold("File"), bold("Before"), bold("After"), bold("Reduction")],
      ...formattedData
    ];
    console.log(
      boxen(bold(`Directory ${ASSET_DIR}:`), {
        padding: {
          left: 1,
          right: 1
        }
      })
    );
    console.log(
      table(data, {
        border: getBorderCharacters(`norc`),
        drawHorizontalLine: (index) => {
          return index === 1;
        }
      })
    );
  });

  const t1 = performance.now();
  const secondsTaken = ((t1 - t0) / 1000).toFixed(0);

  console.log(
    boxen(bold(`Images optimized - ${green(filesize(totalSaved))} saved in ${secondsTaken}s`), {
      padding: {
        left: 3,
        right: 3
      },
      borderColor: "green"
    })
  );
})();
