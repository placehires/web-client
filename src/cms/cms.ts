import CMS from "netlify-cms-app";

import PrivacyPolicyPreview from "./preview-templates/PrivacyPolicyPreview";

// import uploadcare from 'netlify-cms-media-library-uploadcare'
// import cloudinary from 'netlify-cms-media-library-cloudinary'

// CMS.registerMediaLibrary(uploadcare)
// CMS.registerMediaLibrary(cloudinary)

CMS.registerPreviewTemplate("privacy-policy", PrivacyPolicyPreview);
