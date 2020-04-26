import React from "react";
import TopLayout from "./src/layout/TopLayout";

export const wrapRootElement = ({ element }) => (
  <TopLayout>{element}</TopLayout>
);
