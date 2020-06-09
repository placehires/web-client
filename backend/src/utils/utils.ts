export const getFirstName = (fullName: string) => fullName.split(" ")[0];

export const getLastName = (fullName: string) => fullName.split(" ").slice(1).join(" ");
