import { Theme } from "@material-ui/core/styles";
import { CSSProperties } from "@material-ui/core/styles/withStyles";
import theme from "../gatsby-theme-material-ui-top-layout/theme";

export const TOOLBAR_HEIGHT = 64;

export const EMAIL_BAR_HEIGHT = 45.4;

export const LAYOUT_PADDING = 3; // Do not change

// Background for the App (/app)
export const APP_BACKGROUND = "#f3f2ef";

export const BOX_BACKGROUND_COLOR = "#fff";

export const GOLDEN_BACKGROUND = "#fdb03f";

export const PUBLIC_GREY_COLOR = "#F0F0EF";

export const PREVIEW_AVATAR_DIMENSION = 80;

export const PREVIEW_AVATAR_DIMENSIONS = {
  width: PREVIEW_AVATAR_DIMENSION,
  height: PREVIEW_AVATAR_DIMENSION
};

export const TEXT_CAPITALIZE = {
  textTransform: "capitalize" as const
};

export const FULL_SCREEN_WIDTH = {
  width: "100vw",
  marginLeft: "calc(-50vw + 50%)"
};

export const multiLineTrim = (lines: number) => ({
  display: "-webkit-box",
  "-webkit-line-clamp": lines,
  "-webkit-box-orient": "vertical",
  overflow: "hidden",
  textOverflow: "ellipsis"
});

export const addExtraLines = (lines: number) =>
  ({
    "&::after": {
      content: `"${"\\a".repeat(lines + 1)}"`,
      whiteSpace: "pre"
    }
  } as CSSProperties);

const headerBottomBorderDefaultOptions = (theme: Theme) => ({
  borderColor: theme.palette.primary.main,
  width: 96,
  position: "left" as "left" | "center",
  bottomSpacing: -1
});

// border for header, given width applies to md+ screens, for smaller screens, it's shorter
export const headerBottomBorder = (
  theme: Theme,
  options?: Partial<ReturnType<typeof headerBottomBorderDefaultOptions>>
) => {
  const { width, borderColor, position, bottomSpacing } = {
    ...headerBottomBorderDefaultOptions(theme),
    ...options
  };
  return {
    position: "relative" as const,
    marginBottom: theme.spacing(-bottomSpacing),
    "&::after": {
      position: "absolute" as const,
      left: 0,
      bottom: theme.spacing(bottomSpacing),
      width: width - 16,
      borderTop: `6px solid ${borderColor}`,
      content: "''",
      ...(position === "center" && { right: 0, margin: "auto" }),
      [theme.breakpoints.up("md")]: {
        width: width
      }
    }
  };
};

export const noBackgroundWrapper = (minHeight = 500, noPadding = false) => ({
  minHeight: minHeight,
  padding: noPadding ? 0 : "40px 0",
  display: "flex",
  flexDirection: "column" as const,
  justifyContent: "center"
});

export const customButtonColor = (backgroundColor: string) => {
  const { dark } = theme.palette.augmentColor({ main: backgroundColor });
  return {
    backgroundColor,
    color: theme.palette.getContrastText(backgroundColor),
    "&:hover": {
      backgroundColor: dark
    }
  };
};

const defaultDividerWithContentOptions = {
  borderWidth: 1,
  borderColor: "#b7c9cc",
  contentHorizontalPadding: 3
};

export const dividerWithContent = (
  theme: Theme,
  options?: Partial<typeof defaultDividerWithContentOptions>
) => {
  options = {
    ...defaultDividerWithContentOptions,
    ...options
  };
  return {
    position: "relative",
    textAlign: "center",
    "&::before": {
      position: "absolute",
      top: "50%",
      left: 0,
      width: "100%",
      borderTop: `${options.borderWidth}px solid ${options.borderColor}`,
      content: "''"
    },
    "& :first-child": {
      position: "relative",
      zIndex: 1,
      padding: theme.spacing(0, options.contentHorizontalPadding),
      background: "#fff"
    }
  } as CSSProperties;
};

export const profileItemDivider = (theme: Theme) => ({
  marginTop: theme.spacing(2),
  marginBottom: theme.spacing(3)
});
