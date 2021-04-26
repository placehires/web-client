import { CssBaseline } from "@material-ui/core";
import { jssPreset, StylesProvider, ThemeProvider } from "@material-ui/styles";
import { create } from "jss";
import { PreviewTemplateComponentProps } from "netlify-cms-core";
import React, { ComponentType, useEffect, useRef, useState } from "react";
import LoadingComponent from "../components/LoadingComponent";
import MDXProviderWithComponents from "../components/MDXProviderWithComponents";
import theme from "../gatsby-theme-material-ui-top-layout/theme";

/** HOC to provide cms preview with App style */
const withAppStyle = (WrappedComponent: ComponentType<PreviewTemplateComponentProps>) => {
  const WithAppStyle: React.FC<PreviewTemplateComponentProps> = (props) => {
    const [state, setState] = useState({
      ready: false
    } as any);
    const ref = useRef(null) as any;

    useEffect(() => {
      const ownerDocument = ref.current?.ownerDocument;
      if (ownerDocument) {
        setState({
          ready: true,
          jss: create({
            ...jssPreset(),
            insertionPoint: ownerDocument ? ownerDocument.querySelector("#demo-frame-jss") : null
          }),
          sheetsManager: new Map()
        });
      }
    }, [ref.current]);

    if (!props.entry.getIn(["data"]).toJS()) return <LoadingComponent />;

    return (
      <>
        <div id="demo-frame-jss" ref={ref} />
        {state.ready ? (
          <StylesProvider jss={state.jss} sheetsManager={state.sheetsManager}>
            <ThemeProvider theme={theme}>
              <CssBaseline />
              <MDXProviderWithComponents>
                <div
                  style={{
                    margin: "24px 8px"
                  }}
                >
                  <WrappedComponent {...props} />
                </div>
              </MDXProviderWithComponents>
            </ThemeProvider>
          </StylesProvider>
        ) : null}
      </>
    );
  };

  WithAppStyle.displayName = `withAppStyle(${
    WrappedComponent.displayName || WrappedComponent.name
  }`;
  return WithAppStyle;
};

export default withAppStyle;
