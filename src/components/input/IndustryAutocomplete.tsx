import { FormikAutocomplete, FormikAutocompleteProps } from "@matchii-dev/react-component-library";
import React from "react";
import { useIndustriesQuery } from "../../generated/graphqlHooks";
import { Industry } from "../../generated/graphqlTypes";

type OmitFields = "getOptionLabel" | "name" | "options" | "loading";

type IndustryAutocompleteProps<Multiple extends boolean, DisableClearable extends boolean> = Omit<
  FormikAutocompleteProps<Industry, Multiple, DisableClearable, false>,
  OmitFields
>;

const IndustryAutocomplete = <
  Multiple extends boolean | undefined = undefined,
  DisableClearable extends boolean | undefined = undefined
>(
  props: IndustryAutocompleteProps<Multiple, DisableClearable>
) => {
  const { data: industriesData, loading: loadingIndustries } = useIndustriesQuery();

  return (
    <FormikAutocomplete
      fullWidth
      name={props.multiple ? "industries" : "industry"}
      loading={loadingIndustries}
      options={industriesData?.industries || []}
      getOptionLabel={(industry) => industry.name}
      {...props}
    />
  );
};

export default IndustryAutocomplete;
