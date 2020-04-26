import React from "react";
import styled from "styled-components";

import Layout from "../layout/Layout";
import Typography from "@material-ui/core/Typography";
import Grid from "@material-ui/core/Grid";

const CreditsPage = () => (
  <Layout>
    <Grid container>
      <Typography component="h1" variant="h3">
        Credits
      </Typography>
      <Grid container>
        <ul>
          <li>
            Auth image: {""}
            <a
              href="https://unsplash.com/@stilclassics?utm_medium=referral&amp;utm_campaign=photographer-credit&amp;utm_content=creditBadge"
              target="_blank"
              rel="noopener noreferrer"
              title="Download free do whatever you want high-resolution photos from STIL"
            >
              STIL
            </a>
          </li>
        </ul>
      </Grid>
    </Grid>
  </Layout>
);

const Wrapper = styled.div`
  text-align: center;
  padding: 50px;
`;

export default CreditsPage;
