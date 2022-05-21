import { GatsbyLinkProps, Link } from "gatsby";
import React from "react";

type LinkWithHrefProps = Omit<GatsbyLinkProps<unknown>, "ref"> & {
  href: string;
};

/**
 * Gatsby Link component to use for LinkComponent prop in material ui components
 */
const LinkWithHref: React.FC<LinkWithHrefProps> = (props) => {
  return (
    <Link to={props.href} {...(props)} />
  );
};

export default LinkWithHref;
