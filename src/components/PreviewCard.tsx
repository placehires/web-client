import Card from "@material-ui/core/Card";
import CardActionArea from "@material-ui/core/CardActionArea";
import CardContent from "@material-ui/core/CardContent";
import CardMedia from "@material-ui/core/CardMedia";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import React from "react";

type PreviewCardProps = {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  className?: string;
  onClick?: () => void;
};

const PreviewCard: React.FC<PreviewCardProps> = ({
  title,
  subtitle,
  description,
  image,
  onClick,
  className
}) => {
  const classes = useStyles();

  return (
    <CardActionArea onClick={onClick} className={className}>
      <Card>
        <CardMedia className={classes.media} image={image} />
        <CardContent>
          <Typography color="textSecondary">{subtitle}</Typography>
          <Typography variant="h6">{title}</Typography>
          <Typography>{description}</Typography>
        </CardContent>
      </Card>
    </CardActionArea>
  );
};

const useStyles = makeStyles(() => ({
  media: {
    height: 140,
    width: "auto",
    marginLeft: "auto",
    marginRight: "auto"
  }
}));

export default PreviewCard;
