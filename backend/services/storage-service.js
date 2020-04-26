const UUID = require("uuid-v4");
const { bucket } = require("./firebase-service");

// get image URL of stored images
const getStoredImageURL = (path, uuid) =>
  `https://storage.googleapis.com/${process.env.STORAGE_BUCKET}/${path}?alt=media&token=${uuid}`;

// storage paths of images
exports.getCompanyProfilePath = id => `companies/${id}/profile-image.jpg`;

exports.getCompanyBackgroundPath = id => `companies/${id}/background-image.jpg`;

exports.getUserBackgroundPath = uid => `users/${uid}/background-image.jpg`;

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
      }
    };
    const file = bucket.file(destinationPath);
    readStream.pipe(file.createWriteStream(uploadOptions))
      .on("error", reject)
      .on("finish", async () => {
        await file.makePublic();
        resolve(getStoredImageURL(destinationPath, uuid));
      });
  });
};

// upload a file from graphql, returns a promise with download url
exports.uploadGraphqlFile = async (file, destinationPath) => {
  if (!file) return;
  const { createReadStream } = await file;
  const readStream = createReadStream();
  return uploadFile(readStream, destinationPath);
};
