import { SvgIconComponent } from "@material-ui/icons";
import { ComponentType } from "react";

export type AppRoute = {
  path: string;
  name: string;
  icon: SvgIconComponent;
  component: ComponentType;
};
