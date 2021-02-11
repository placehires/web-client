import CMS from "netlify-cms-app";
import ArticlePreview from "./preview-templates/ArticlePreview";
import MarkdownBodyPreview from "./preview-templates/MarkdownBodyPreview";
import withAppStyle from "./withAppStyle";

const env = process.env.ACTIVE_ENV || process.env.NODE_ENV;

CMS.init({
  config: {
    backend: {
      name: env === "production" ? "git-gateway" : "test-repo"
    }
  } as any
});

CMS.registerPreviewTemplate("privacy-policy", withAppStyle(MarkdownBodyPreview));
CMS.registerPreviewTemplate("terms-of-service", withAppStyle(MarkdownBodyPreview));
CMS.registerPreviewTemplate("articles", withAppStyle(ArticlePreview));
