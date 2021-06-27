import { Theme } from "@material-ui/core/styles";

const types = ["success", "info", "warning", "danger"] as const;

/* Notification styles that use same colors as theme from material ui */
const notificationsStyle = (theme: Theme, type: typeof types[number]) => {
  const paletteColors = theme.palette[type === "danger" ? "error" : type];
  return `
.notification__item--${type} {
    background-color: ${paletteColors.main};
    border-left: 8px solid ${paletteColors.dark};
}
.notification__item--${type} .notification__timer {
    background-color: ${paletteColors.main};
}
.notification__item--${type} .notification__close {
    background-color: ${paletteColors.main};
}

`;
};

const notificationsStyles = (theme: Theme) => {
  return types.map((type) => notificationsStyle(theme, type)).join("");
};

export default notificationsStyles;
