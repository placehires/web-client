import "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    darkBackground: Palette["background"];
  }
  interface PaletteOptions {
    darkBackground?: PaletteOptions["background"];
  }
  interface TypeText {
    tertiary: string;
  }
}
