import CMS from "netlify-cms-app";
import PrivacyPolicyPreview from "./preview-templates/PrivacyPolicyPreview";

// import uploadcare from 'netlify-cms-media-library-uploadcare'
// import cloudinary from 'netlify-cms-media-library-cloudinary'
const env = process.env.ACTIVE_ENV || process.env.NODE_ENV;

CMS.init({
  config: {
    backend: {
      name: env === "production" ? "git-gateway" : "test-repo"
    }
  } as any
});

// CMS.registerMediaLibrary(uploadcare)
// CMS.registerMediaLibrary(cloudinary)

// currently has a bug with MDX renderer when preview
CMS.registerPreviewTemplate("privacy-policy", PrivacyPolicyPreview);
// CMS.registerPreviewTemplate("articles", ArticlePreview);
