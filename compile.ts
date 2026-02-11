await Bun.build({
  entrypoints: ["./src/index.ts"],
  compile: {
    outfile: "./release",
    // windows: {
    //   title: "Bun on The Edge",
    //   publisher: "Lejbl",
    //   description: "This is the edge",
    //   hideConsole: true,
    //   icon: "./src/favicon.ico",
    // },
  },
  minify: true,
  sourcemap: "linked",
});
