import withAuthentication, { AuthInjectedProps } from "../../hocs/withAuthentication";
import { Card, CardHeader, CardContent, Button, Typography} from "@material-ui/core";


const MatchingQuestionaire = () => {
    return (
        <Card>
            <CardHeader title="Matching Questionaire" maxWidth={600}/>
            <CardContent> 
              <Typography> Complete the Questionaire for accurate matchings </Typography>
              <Button variant="contained" > Continue </Button>
            </CardContent>
        </Card>
    )

}

export default withAuthentication(MatchingQuestionaire);
