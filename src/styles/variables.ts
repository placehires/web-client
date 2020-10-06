export const LAYOUT_PADDING = 3;
export const BOX_BACKGROUND_COLOR = "#e8e8e8";
export const BOX_SHADOW = {
  boxShadow: "0px 10px 20px #00000029",
  borderRadius: 10
};
export const TEXT_CAPITALIZE = {
  textTransform: "capitalize" as const
};
export const FULL_SCREEN_WIDTH = {
  width: "100vw",
  marginLeft: "calc(-50vw + 50%)"
};
export const headerBottomBorder = (borderColor: string) => ({
  position: "relative" as const,
  "&::after": {
    position: "absolute" as const,
    left: 0,
    bottom: -4,
    width: 96,
    borderTop: `6px solid ${borderColor}`,
    content: "''"
  }
});
