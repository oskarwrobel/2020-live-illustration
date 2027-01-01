import { defineConfig } from "vite";
import svgo from "vite-plugin-svgo";

export default defineConfig({
  test: {
    environment: "jsdom",
  },
  plugins: [
    svgo({
      multipass: true,
      plugins: [
        {
          name: "preset-default",
          params: {
            overrides: {
              convertShapeToPath: false,
              collapseGroups: false,
            },
          },
        },
        {
          name: "prefixIds",
          params: {
            prefixIds: false,
            prefixClassNames: true,
          },
        },
      ],
    }),
  ],
});
