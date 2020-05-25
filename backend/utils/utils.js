exports.getFirstName = fullName => fullName.split(" ")[0];

exports.getLastName = fullName => fullName.split(" ").slice(1).join(" ");
