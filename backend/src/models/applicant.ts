import { createSchema, Type, typedModel, ExtractProps } from "ts-mongoose";

const experienceSchema = createSchema({
  companyName: Type.string(),
  description: Type.string(),
  startDate: Type.date(),
  endDate: Type.date()
});

const projectSchema = createSchema({
  name: Type.string(),
  description: Type.string(),
  link: Type.string()
});

const educationSchema = createSchema({
  institution: Type.string(),
  degree: Type.string(),
  startYear: Type.number({
    min: 1980,
    max: 2040
  }),
  endYear: Type.number({
    min: 1980,
    max: 2040
  }),
  grade: Type.string(),
  field: Type.string()
});

const applicantSchema = createSchema({
  _id: Type.string(),
  backgroundURL: Type.string(),
  firstName: Type.string(),
  lastName: Type.string(),
  seeking: Type.boolean({ default: false }),
  headline: Type.string(),
  summary: Type.string(),
  experience: Type.array({ default: [] }).of(experienceSchema),
  projects: Type.array({ default: [] }).of(projectSchema),
  education: Type.array({ default: [] }).of(educationSchema),
  skills: Type.array({ default: [] }).of(Type.string()),
  jobCategories: Type.array({ default: [] }).of(Type.string())
});

export type ApplicantProps = ExtractProps<typeof applicantSchema>;
export default typedModel("Applicant", applicantSchema);
