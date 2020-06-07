import UUID from "uuid-v4";
import { bucket } from "./firebase-service";

// get image URL of stored images
const getStoredImageURL = (path, uuid) =>
  `https://storage.googleapis.com/${process.env.STORAGE_BUCKET}/${path}?alt=media&token=${uuid}`;

// upload a file from read stream, return promise with a download url with
// public auth token that doesn't expire (getSignedUrl expires after 7 days)
const uploadFile = (readStream, destinationPath) => {
  return new Promise((resolve, reject) => {
    const uuid = UUID();
    const uploadOptions = {
      metadata: {
        metadata: {
          firebaseStorageDownloadTokens: uuid
        }
      },
      public: true
    };
    const file = bucket.file(destinationPath);
    readStream.pipe(file.createWriteStream(uploadOptions))
      .on("error", reject)
      .on("finish", () => resolve(getStoredImageURL(destinationPath, uuid)));
  });
};

// storage paths of images
export const getCompanyProfilePath = id => `companies/${id}/profile-image.jpg`;

export const getCompanyBackgroundPath = id => `companies/${id}/background-image.jpg`;

export const getUserBackgroundPath = uid => `users/${uid}/background-image.jpg`;

// upload a file from graphql, returns a promise with download url
export const uploadGraphqlFile = async (file, destinationPath) => {
  if (!file) return;
  const { createReadStream } = await file;
  const readStream = createReadStream();
  return uploadFile(readStream, destinationPath);
};
