const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const companySchema = new Schema({
  name: String,
  avatarURL: String,
  backgroundURL: String,
  overview: String,
  headquarters: String,
  locations: {
    type: [String],
    default: []
  },
  industry: String,
  website: String,
  companySize: {
    type: Number,
    min: 0,
    max: 5
  }
});

module.exports = mongoose.model("Company", companySchema);
