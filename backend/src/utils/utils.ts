export const getFirstName = fullName => fullName.split(" ")[0];

export const getLastName = fullName => fullName.split(" ").slice(1).join(" ");
