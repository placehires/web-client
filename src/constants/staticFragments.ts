import { graphql } from "gatsby";

export const FLUID_IMAGE = graphql`
  fragment fluidImage on File {
    childImageSharp {
      gatsbyImageData(layout: FULL_WIDTH)
    }
  }
`;
