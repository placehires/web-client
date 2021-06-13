import { Avatar, Button } from "@material-ui/core";
import { action } from "@storybook/addon-actions";
import { Meta, Story } from "@storybook/react";
import { Form, Formik } from "formik";
import React from "react";
import companyPlaceholder from "../../../assets/icons/companyPlaceholder.png";
import FormikAutocompleteTextField, {
  FormikAutoCompleteTextFieldProps
} from "../../../components/input/formik/FormikAutocompleteTextField";

export default {
  title: "Components/Input/Formik/FormikAutocompleteTextField",
  component: FormikAutocompleteTextField
} as Meta;

const selected = {
  _id: "1",
  name: "BOO",
  avatarURL: "https://i.insider.com/5e32f2a324306a19834af322?width=1136&format=jpeg"
};

const options = [
  selected,
  {
    _id: "2",
    name: "Yeeee",
    avatarURL:
      "https://helpx.adobe.com/content/dam/help/en/photoshop/using/convert-color-image-black-white/jcr_content/main-pars/before_and_after/image-before/Landscape-Color.jpg"
  },
  {
    _id: "3",
    name: "IBM",
    avatarURL: "https://cdn.jpegmini.com/user/images/slider_puffin_before_mobile.jpg"
  }
];

type StoryProps = FormikAutoCompleteTextFieldProps<any, boolean, boolean, boolean> & {
  initialValues: unknown;
};

const Template: Story<StoryProps> = (args) => (
  <Formik initialValues={args.initialValues} onSubmit={action("Submitting")}>
    <Form>
      <FormikAutocompleteTextField {...args} />
      <Button type="submit">Submit</Button>
    </Form>
  </Formik>
);

const freeFormArgs = {
  freeSolo: true,
  inputName: "company",
  options: options.map((c) => c.name)
};

export const Freeform = Template.bind({});
Freeform.args = {
  id: "1",
  ...freeFormArgs,
  initialValues: {
    company: ""
  }
};

export const FreeformWithInitialValue = Template.bind({});
FreeformWithInitialValue.args = {
  id: "2",
  ...freeFormArgs,
  initialValues: {
    company: selected.name
  }
};

const comboArgs = {
  name: "company",
  options: options,
  getOptionLabel: (c: any) => c.name
};

export const ComboBox = Template.bind({});
ComboBox.args = {
  id: "3",
  ...comboArgs,
  initialValues: {
    company: null
  }
};

export const ComboBoxWithInitialValue = Template.bind({});
ComboBoxWithInitialValue.args = {
  id: "4",
  ...comboArgs,
  initialValues: {
    company: selected
  }
};

const multiComboArgs = {
  required: true,
  name: "companies",
  multiple: true,
  options: options,
  getOptionLabel: (c: any) => c.name
};

export const MultiComboBox = Template.bind({});
MultiComboBox.args = {
  id: "5",
  ...multiComboArgs,
  initialValues: {
    companies: []
  }
};

export const MultiComboBoxWithInitialValue = Template.bind({});
MultiComboBoxWithInitialValue.args = {
  id: "6",
  ...multiComboArgs,
  initialValues: {
    companies: [selected]
  }
};

const withImageArgs: Partial<StoryProps> = {
  required: true,
  name: "company",
  options: options,
  getOptionLabel: (c) => c.name,
  getOptionImage: (c) => <Avatar variant="square" src={c.avatarURL} />
};

export const WithOptionImages = Template.bind({});
WithOptionImages.args = {
  id: "7",
  ...withImageArgs,
  initialValues: {
    company: null
  }
};

export const WithOptionImagesAndInputImage = Template.bind({});
WithOptionImagesAndInputImage.args = {
  id: "8",
  ...withImageArgs,
  initialValues: {
    company: selected
  },
  defaultOptionImage: <Avatar variant="square" src={companyPlaceholder} />
};

export const WithOptionImagesAndFreeSoloInputImage = Template.bind({});
WithOptionImagesAndFreeSoloInputImage.args = {
  id: "9",
  ...withImageArgs,
  initialValues: {
    company: selected
  },
  freeSolo: true,
  defaultOptionImage: <Avatar variant="square" src={companyPlaceholder} />
};
