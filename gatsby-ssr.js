// Similar to https://github.com/hupe1980/gatsby-plugin-material-ui/blob/master/gatsby-plugin-material-ui/src/gatsby-ssr.js
// but with tss-react cache included
import createCache from "@emotion/cache";
import { CacheProvider } from "@emotion/react";
import createEmotionServer from "@emotion/server/create-instance";
import * as React from "react";
import { renderToString } from "react-dom/server";
import { getTssDefaultEmotionCache } from "tss-react";
import emotionCacheProps from "./src/gatsby-theme-material-ui-top-layout/emotion-cache-props";

const serverToHeadComponents = (server, html) => {
  return server
    .extractCriticalToChunks(html)
    .styles.map((style) => (
      <style
        data-emotion={`${style.key} ${style.ids.join(` `)}`}
        key={style.key}
        dangerouslySetInnerHTML={{ __html: style.css }}
      />
    ));
};

// Fixes SSR compatibility of mui and tss
export const replaceRenderer = ({ bodyComponent, setHeadComponents, replaceBodyHTMLString }) => {
  const tssCache = getTssDefaultEmotionCache({ doReset: true });
  const muiCache = createCache(emotionCacheProps);
  const tssEmotionServer = createEmotionServer(tssCache);
  const muiEmotionServer = createEmotionServer(muiCache);
  const html = renderToString(<CacheProvider value={muiCache}>{bodyComponent}</CacheProvider>);

  setHeadComponents([
    ...serverToHeadComponents(muiEmotionServer, html),
    ...serverToHeadComponents(tssEmotionServer, html)
  ]);

  replaceBodyHTMLString(html);
};
