import CMS from "netlify-cms-app";

import PrivacyPolicyPreview from "./preview-templates/PrivacyPolicyPreview";

// import uploadcare from 'netlify-cms-media-library-uploadcare'
// import cloudinary from 'netlify-cms-media-library-cloudinary'
const env = process.env.ACTIVE_ENV || process.env.NODE_ENV;

CMS.init({
  config: {
    backend: {
      name: env === "production" ? "git-gateway" : "test-repo",
    }
  } as any,
})

// CMS.registerMediaLibrary(uploadcare)
// CMS.registerMediaLibrary(cloudinary)

CMS.registerPreviewTemplate("privacy-policy", PrivacyPolicyPreview);
