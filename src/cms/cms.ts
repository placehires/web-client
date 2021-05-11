import CMS from "netlify-cms-app";
import BlogPostPreview from "./preview-templates/BlogPostPreview";
import MarkdownBodyPreview from "./preview-templates/MarkdownBodyPreview";
import uploadcare from 'netlify-cms-media-library-uploadcare'
import withAppStyle from "./withAppStyle";

const env = process.env.ACTIVE_ENV || process.env.NODE_ENV;

CMS.init({
  config: {
    backend: {
      name: env === "production" ? "git-gateway" : "test-repo"
    }
  } as any
});

CMS.registerMediaLibrary(uploadcare);
CMS.registerPreviewTemplate("privacy-policy", withAppStyle(MarkdownBodyPreview));
CMS.registerPreviewTemplate("terms-of-service", withAppStyle(MarkdownBodyPreview));
CMS.registerPreviewTemplate("blog", withAppStyle(BlogPostPreview));
