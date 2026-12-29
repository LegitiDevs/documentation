import { usePaths } from "vitepress-openapi";
const spec = await (await fetch("https://api.legiti.dev/openapi")).json();

export default {
  paths() {
    return usePaths({ spec })
      .getPathsByVerbs()
      .map(({ operationId, summary }) => {
        return {
          params: {
            operationId,
            pageTitle: `${summary} | Legitimoose API`,
          },
        };
      });
  },
};
