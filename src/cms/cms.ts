import CMS from "netlify-cms-app";
import ArticlePreview from "./preview-templates/ArticlePreview";
import PrivacyPolicyPreview from "./preview-templates/PrivacyPolicyPreview";
import TermsOfServicePreview from "./preview-templates/TermsOfServicePreview";
import withAppStyle from "./withAppStyle";

const env = process.env.ACTIVE_ENV || process.env.NODE_ENV;

CMS.init({
  config: {
    backend: {
      name: env === "production" ? "git-gateway" : "test-repo"
    }
  } as any
});

CMS.registerPreviewTemplate("privacy-policy", withAppStyle(PrivacyPolicyPreview));
CMS.registerPreviewTemplate("terms-of-service", withAppStyle(TermsOfServicePreview));
CMS.registerPreviewTemplate("articles", withAppStyle(ArticlePreview));
