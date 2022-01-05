// Similar to https://github.com/hupe1980/gatsby-plugin-material-ui/blob/master/gatsby-plugin-material-ui/src/gatsby-ssr.js
// but with tss-react cache included
import * as React from "react";
import { CacheProvider } from "@emotion/react";
import createEmotionServer from "@emotion/server/create-instance";
import { renderToString } from "react-dom/server";
import { getTssDefaultEmotionCache } from "tss-react"
import emotionCacheProps from "./src/gatsby-theme-material-ui-top-layout/emotion-cache-props";
import createCache from "@emotion/cache";

const serverToHeadComponents = (server, html) => {
  return server.extractCriticalToChunks(html).styles.map((style) => (
    <style
      data-emotion={`${style.key} ${style.ids.join(` `)}`}
      key={style.key}
      dangerouslySetInnerHTML={{ __html: style.css }}
    />
  ))
}

export const replaceRenderer = ({
                                  bodyComponent,
                                  setHeadComponents,
                                  replaceBodyHTMLString,
                                }) => {
  const tssCache = getTssDefaultEmotionCache({ doReset: true });
  const muiCache = createCache(emotionCacheProps);
  const tssEmotionServer = createEmotionServer(tssCache);
  const muiEmotionServer = createEmotionServer(muiCache);
  const html = renderToString(<CacheProvider value={muiCache}>{bodyComponent}</CacheProvider>);

  setHeadComponents(
    [
      ...serverToHeadComponents(muiEmotionServer, html),
      ...serverToHeadComponents(tssEmotionServer, html),
    ]
  );

  replaceBodyHTMLString(html);
};