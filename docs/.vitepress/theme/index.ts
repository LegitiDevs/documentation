import DefaultTheme from "vitepress/theme";
import { theme, useTheme, useOpenapi } from "vitepress-openapi/client";
import "vitepress-openapi/dist/style.css";
import "./global.css";

import { Theme } from "vitepress";

export default {
  extends: DefaultTheme,
  async enhanceApp(ctx) {
    const spec = await (await fetch("https://api.legiti.dev/openapi")).json();

    useOpenapi({ spec });

    // Use the theme.
    theme.enhanceApp(ctx);

    useTheme({
      operation: {
        defaultBaseUrl: "https://api.legiti.dev",
      },
    });
  },
} satisfies Theme;
