import CMS from "netlify-cms-app";
import ArticlePreview from "./preview-templates/ArticlePreview";
import PrivacyPolicyPreview from "./preview-templates/PrivacyPolicyPreview";
import TermsOfServicePreview from "./preview-templates/TermsOfServicePreview";
import withAppStyle from "./withAppStyle";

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
CMS.registerPreviewTemplate("privacy-policy", withAppStyle(PrivacyPolicyPreview));
CMS.registerPreviewTemplate("terms-of-service", withAppStyle(TermsOfServicePreview));
CMS.registerPreviewTemplate("articles", withAppStyle(ArticlePreview));
