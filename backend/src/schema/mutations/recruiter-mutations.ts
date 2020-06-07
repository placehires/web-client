import { GraphQLNonNull, GraphQLID } from "graphql";
import { GraphQLUpload } from "graphql-upload";
import Recruiter from "../../models/recruiter";
import RecruiterType from "../types/recruiter-type";
import { updateUser } from "../../services/user-service";
import { checkCorrectUser } from "../errors";
import { SanitizedStringInput } from "../types/custom-scalars";
import { uploadGraphqlFile, getUserBackgroundPath } from "../../services/storage-service";

const recruiterMutations = {
  updateRecruiter: {
    description: "Update the profile details of a specific recruiter user",
    type: RecruiterType,
    args: {
      id: { type: GraphQLNonNull(GraphQLID) },
      backgroundFile: { type: GraphQLUpload },
      firstName: { type: SanitizedStringInput },
      lastName: { type: SanitizedStringInput },
      summary: { type: SanitizedStringInput }
    },
    resolve: async (parent, args, { user }) => {
      const { id, backgroundFile, ...rest } = args;
      checkCorrectUser(user, id);
      const backgroundURL = await uploadGraphqlFile(backgroundFile, getUserBackgroundPath(id));
      if (backgroundURL) rest.backgroundURL = backgroundURL;
      const updated = await Recruiter.findByIdAndUpdate(id, rest, { new: true });
      if (updated) {
        const { _id, firstName, lastName } = updated;
        if ("firstName" in rest || "lastName" in rest) {
          updateUser(_id, { displayName: `${firstName} ${lastName}` });
        }
      }
      return updated;
    }
  }
};

export default recruiterMutations;
