import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";
import React from "react";

import Layout from "../layout/Layout";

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

export default CreditsPage;
