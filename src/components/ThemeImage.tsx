import { makeStyles } from "@matchii-dev/react-component-library";
import React, { useRef, useState } from "react";
import { handleImagePreview } from "../utils/inputUtils";

type ThemeImageProps = {
  imageLink?: string;
  setImage?: (image: File) => void;
};

const ThemeImage: React.FC<ThemeImageProps> = ({ imageLink, setImage }) => {
  const { classes } = useStyles({ setImage });
  const [themePreview, setThemePreview] = useState(null);
  const themeInput = useRef(null);

  const handleClick = () => setImage && themeInput.current.click();

  return (
    <div className={classes.defaultThemeImg} onClick={handleClick}>
      <img src={themePreview || imageLink} className={classes.themeImg} alt="" />
      <input
        hidden
        ref={themeInput}
        type="file"
        accept="image/*"
        onChange={(e) => handleImagePreview(e.target.files[0], setImage, setThemePreview)}
      />
    </div>
  );
};

const useStyles = makeStyles<ThemeImageProps>()((theme, props) => ({
  defaultThemeImg: {
    position: "relative",
    width: "100%",
    height: 250,
    backgroundImage:
      "url(https://project-bes.s3.ca-central-1.amazonaws.com/solid-gray-background-8438-4.jpg)",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    cursor: props.setImage && "pointer",
    "&:hover": {
      opacity: props.setImage && 0.7
    }
  },
  themeImg: {
    width: "100%",
    objectFit: "cover",
    height: "100%"
  }
}));

export default ThemeImage;
