import { createSchema, Type, typedModel, ExtractProps } from "ts-mongoose";

const companySchema = createSchema({
  name: Type.string(),
  avatarURL: Type.string(),
  backgroundURL: Type.string(),
  overview: Type.string(),
  headquarters: Type.string(),
  locations: Type.array({ default: [] }).of(Type.string()),
  industry: Type.string(),
  website: Type.string(),
  companySize: Type.number({
    min: 0,
    max: 5
  }),
  images: Type.array({ default: [] }).of(Type.string())
});

export type CompanyProps = ExtractProps<typeof companySchema>;
export default typedModel("Company", companySchema);
