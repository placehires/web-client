const { GraphQLNonNull, GraphQLID } = require("graphql");
const { GraphQLUpload } = require("graphql-upload");
const Recruiter = require("../../models/recruiter");
const RecruiterType = require("../types/recruiter-type");
const userService = require("../../services/user-service");
const { checkCorrectUser } = require("../errors");
const { SanitizedStringInput } = require("../types/custom-scalars");
const { uploadGraphqlFile, getUserBackgroundPath } = require("../../services/storage-service");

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
      const updated = await Recruiter.findByIdAndUpdate(id, { $set: rest }, { new: true });
      if (updated) {
        const { _id, firstName, lastName } = updated;
        if ("firstName" in rest || "lastName" in rest) {
          userService.updateUser(_id, { displayName: `${firstName} ${lastName}` });
        }
      }
      return updated;
    }
  }
};

module.exports = recruiterMutations;
