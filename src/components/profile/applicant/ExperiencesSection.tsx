import { Avatar, Divider } from "@material-ui/core";
import { makeStyles, Theme } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import { format } from "date-fns";
import React, { useMemo, useState } from "react";
import { employmentTypeToReadable, getCompanyAvatarURL } from "../../../constants/general";
import { Experience } from "../../../generated/graphqlTypes";
import { useModalState } from "../../../hooks/dialogHooks";
import BoxLayout from "../../BoxLayout";
import HeaderWithActions from "../../HeaderWithActions";
import SectionWithHoverEdit from "../../SectionWithHoverEdit";
import ExperiencesModal from "./ExperiencesModal";

type ExperiencesSectionProps = {
  experiences: Experience[];
  isCurrentUser?: boolean;
};

const ExperiencesSection: React.FC<ExperiencesSectionProps> = ({ experiences, isCurrentUser }) => {
  const [open, handleOpen, handleClose] = useModalState();
  const [experienceToUpdate, setExperienceToUpdate] = useState<Experience>();
  const classes = useStyles();

  const sortedExperiences = useMemo(() => {
    const copy = [...experiences];
    return copy.sort((e1, e2) => {
      if (e1.endDate === e2.endDate) {
        if (e1.startDate > e2.startDate) return -1;
        else if (e1.startDate < e2.startDate) return 1;
        else return 0;
      } else if (e1.endDate === null) {
        return -1;
      } else if (e2.endDate === null) {
        return 1;
      } else if (e1.endDate > e2.endDate) {
        return -1;
      } else {
        return 1;
      }
    });
  }, [experiences]);

  // TODO: add employement type
  return (
    <>
      <BoxLayout>
        <HeaderWithActions
          title="Experiences"
          actions={isCurrentUser && ["add"]}
          actionHandlers={[() => handleOpen()]}
        />
        {sortedExperiences.map((experience, index) => (
          <SectionWithHoverEdit
            key={index}
            onIconClick={() => {
              setExperienceToUpdate(experience);
              handleOpen();
            }}
          >
            <div className={classes.item}>
              <Avatar
                className={classes.avatar}
                variant="square"
                src={getCompanyAvatarURL(experience.companyAvatarURL)}
              />
              <div className={classes.itemDetails}>
                <Typography variant="h6">{experience.position}</Typography>
                <Typography color="textSecondary">
                  {experience.companyName}{" "}
                  {experience.employmentType
                    ? `\u00B7 ${employmentTypeToReadable(experience.employmentType)}`
                    : ""}
                </Typography>
                <Typography color="textSecondary" gutterBottom>
                  {format(new Date(experience.startDate), "MMM yyyy")} -{" "}
                  {experience.endDate
                    ? format(new Date(experience.endDate), "MMM yyyy")
                    : "Present"}
                </Typography>
                <Typography className={classes.itemDescription}>
                  {experience.description}
                </Typography>
                {index != experiences.length - 1 ? (
                  <Divider variant="fullWidth" className={classes.divider} />
                ) : null}
              </div>
            </div>
          </SectionWithHoverEdit>
        ))}
      </BoxLayout>
      <ExperiencesModal
        open={open}
        onClose={handleClose}
        onExited={() => setExperienceToUpdate(null)}
        defaultExperience={experienceToUpdate}
      />
    </>
  );
};

export const useStyles = makeStyles((theme: Theme) => ({
  avatar: {
    width: 80,
    height: 80
  },
  item: {
    display: "flex"
  },
  itemDetails: {
    flex: 1,
    margin: theme.spacing(0, 2)
  },
  itemDescription: {
    whiteSpace: "pre-line"
  },
  divider: {
    marginTop: theme.spacing(2),
    marginBottom: theme.spacing(2)
  },
  textWithIcon: {
    display: "flex",
    flexWrap: "nowrap",
    whiteSpace: "nowrap",
    "& svg": {
      marginRight: theme.spacing(1)
    }
  }
}));

export default ExperiencesSection;
