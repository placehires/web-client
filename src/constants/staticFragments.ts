import { graphql } from "gatsby";

export const FLUID_IMAGE = graphql`
  fragment fluidImage on File {
    childImageSharp {
      gatsbyImageData(quality: 100, layout: FULL_WIDTH, placeholder: BLURRED)
    }
  }
`;
