import React from "react";
import Typography from "@material-ui/core/Typography";
import Avatar from "@material-ui/core/Avatar";
import NotificationsIcon from "@material-ui/icons/Notifications";
import Paper from "@material-ui/core/Paper";
import styled from "styled-components";

type NotificationPopupProps = {
  message: string;
  photoURL?: string;
  onClick?: () => void;
};

const NotificationPopup: React.FC<NotificationPopupProps> = ({
  message,
  photoURL,
  onClick
}) => {
  return (
    <PaperWrapper variant="outlined" onClick={onClick}>
      <Title>New Notification</Title>
      <CloseButton>&times;</CloseButton>
      <Body>
        <Image src={photoURL}>
          <NotificationsIcon />
        </Image>
        <ContentWrapper>
          <MainText variant="body2">{message}</MainText>
          <Typography variant="body2" color="primary">
            a few seconds ago
          </Typography>
        </ContentWrapper>
      </Body>
    </PaperWrapper>
  );
};

const PaperWrapper = styled(Paper)`
  display: flex;
  flex-direction: column;
  padding: 4px 8px;
  width: 100%;
`;

const Title = styled.div`
  font-weight: 700;
  font-size: 14px;
`;

const CloseButton = styled.div`
  position: absolute;
  font-size: 12px;
  width: 18px;
  height: 18px;
  top: 10px;
  right: 5px;
`;

const Body = styled.div`
  display: flex;
  margin: 5px 0;
  align-items: center;
`;

const Image = styled(Avatar)`
  width: 45px;
  height: 45px;
  margin-right: 6px;
`;

const ContentWrapper = styled.div`
  max-height: 76px;
`;

const MainText = styled(Typography)`
  max-height: 57px;
  overflow: hidden;
  margin-bottom: 2px;
`;

export default NotificationPopup;
