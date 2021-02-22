import { graphql } from "gatsby";

export const FLUID_IMAGE = graphql`
  fragment fluidImage on File {
    childImageSharp {
      fluid(maxWidth: 1128, quality: 100) {
        ...GatsbyImageSharpFluid_withWebp
      }
    }
  }
`;
