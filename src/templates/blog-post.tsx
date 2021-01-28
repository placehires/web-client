import { Typography } from "@material-ui/core";
import { graphql, useStaticQuery } from "gatsby";
import GatsbyImage, { FluidObject } from "gatsby-image";
import React from "react";
import PublicLayout from "../layout/PublicLayout";
import { makeStyles, Theme } from '@material-ui/core/styles';
import RenderMarkdown from "../cms/RenderMarkdown";


// type BlogProps = {
//   imageSrc: string;
//   summary: string;
//   title: string;
//   author: string;
//   date: string;
//   content: string;
// }
type BlogPostTemplateProps = {
  content: string,
  summary: string,
  author: string,
  title: string,
  date: string,
  image: FluidObject,
};
export const BlogPostTemplate : React.FC<BlogPostTemplateProps> = ({content, summary, author, title, date, image}) => {
  const classes = useStyles();
  return (
    <section>
      <div className={classes.intro}>
        <Typography variant="h3" align="center" className={classes.title}>{title}</Typography>
        <Typography color="textSecondary" className={classes.summary}> {summary}</Typography>
        <div className={classes.authorDate}>
          <Typography color="primary" className={classes.author}>{author}</Typography>
          <Typography color="textSecondary">{date}</Typography>
        </div>
      </div><GatsbyImage fluid={image} loading="eager" />
        <div className={classes.body}>
          <RenderMarkdown>{content}</RenderMarkdown>
        </div>
    </section>
  )
}



type BlogProps = {
  data: any;
};


const Blog: React.FC<BlogProps>  = ({data}) => {
  const  {mdx, image1} = data
  return (
    <PublicLayout>
      <BlogPostTemplate content={mdx.body} author={mdx.frontmatter.author} title={mdx.frontmatter.title} date={mdx.frontmatter.date} summary={mdx.frontmatter.summary} image={image1.childImageSharp.fluid}></BlogPostTemplate>
    </PublicLayout>
  );
};

export default Blog;

export const pageQuery = graphql`
    query MyQuery($id: String!) {
      mdx(id: {eq: $id}) {
        body
        slug
        frontmatter{
          title
          author
          date
          featuredpost
          summary
        }
      }

      image1: file(relativePath: { eq: "home1.png" }) {
        ...fluidImage
      }
    }

    
`

const useStyles = makeStyles((theme: Theme) => ({
  intro: {

  },
  title:{
    marginTop:40,
  },

  summary: {
    marginTop: 20,
  },

  authorDate: {
    display: "flex",
    marginTop: 20,
    marginBottom: 30,
  },
  author: {
    marginRight: 10,
  },
  body: {
    marginBottom: 100,

  },

  content: {
    marginTop: 30,
    marginLeft: 60,
    marginRight: 60,
  }
}),
);
