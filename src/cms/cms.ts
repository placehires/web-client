import CMS from "netlify-cms-app";
import { CmsConfig } from "netlify-cms-core";
import BlogPostPreview from "./preview-templates/BlogPostPreview";
import MarkdownBodyPreview from "./preview-templates/MarkdownBodyPreview";
import withAppStyle from "./withAppStyle";

const env = process.env.GATSBY_ACTIVE_ENV || process.env.NODE_ENV;
const baseBranch = process.env.GATSBY_BASE_BRANCH;

CMS.init({
  config: {
    backend: {
      name: ["production", "staging"].includes(env) ? "git-gateway" : "test-repo",
      branch: baseBranch || (env === "production" ? "master" : "develop")
    },
    publish_mode:
      !baseBranch || ["master", "develop"].includes(baseBranch) ? "editorial_workflow" : "simple"
  } as CmsConfig
});

CMS.registerPreviewTemplate("privacy-policy", withAppStyle(MarkdownBodyPreview));
CMS.registerPreviewTemplate("terms-of-service", withAppStyle(MarkdownBodyPreview));
CMS.registerPreviewTemplate("blog", withAppStyle(BlogPostPreview));
