import React, { useState } from "react";
import { graphql, useStaticQuery } from "gatsby";

const getImageQuery = (relativePath: string) => graphql`
  query ImageQuery {
    file(relativePath: { eq: "static/how-it-works.jpg" }) {
      childImageSharp {
        fluid {
          ...GatsbyImageSharpFluid
        }
      }
    }
  }
`;

const query = `query ImageQuery {
          file(relativePath: { eq:"static/how-it-works.jpg" }) {
              childImageSharp {
                  fluid {
                      ...GatsbyImageSharpFluid
                  }
              }
          }
      }`;

const useStaticImage = (relativeUrlFromImgFolder: string) => {
  return useStaticQuery(graphql);
};

export default useStaticImage;
