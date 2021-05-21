import CMS from "netlify-cms-app";
import BlogPostPreview from "./preview-templates/BlogPostPreview";
import MarkdownBodyPreview from "./preview-templates/MarkdownBodyPreview";
import withAppStyle from "./withAppStyle";

const env = process.env.GATSBY_ACTIVE_ENV || process.env.NODE_ENV;
const baseBranch = process.env.GATSBY_BASE_BRANCH;

CMS.init({
  config: {
    backend: {
      name: env === "production" || env === "staging" ? "git-gateway" : "test-repo",
      branch: baseBranch || (env === "production" ? "master" : "develop")
    }
  } as any
});

CMS.registerPreviewTemplate("privacy-policy", withAppStyle(MarkdownBodyPreview));
CMS.registerPreviewTemplate("terms-of-service", withAppStyle(MarkdownBodyPreview));
CMS.registerPreviewTemplate("blog", withAppStyle(BlogPostPreview));
