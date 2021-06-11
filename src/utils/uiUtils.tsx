import React from "react";
import { SelectOption } from "../constants/general";

export const selectOptionsToOptionNodes = (opts: SelectOption[]) => {
  return opts.map((option) => (
    <option key={option.value} value={option.value}>
      {option.label}
    </option>
  ));
};
