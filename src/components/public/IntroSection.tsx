import React from "react";

export type IntroSectionProps = {
  children: React.ReactNode;
};

const IntroSection: React.FC<IntroSectionProps> = ({ children }) => {
  return (
    <div>
      {children}
      {/* {withBackground ? (
          <div className={classes.backgroundWrapper}>
            {props.image ? (
              <BackgroundImage
                alt={`Matchii ${props.pageTitleOnBackground || ""} Hero Image`}
                image={props.image}
                loading="eager"
                contentClassName={classes.backgroundContent}
                fullHeight
              >
                {mainHeaderSection}
                {headerChildren}
              </BackgroundImage>
            ) : (
              <>
                {mainHeaderSection}
                {headerChildren}
              </>
            )}
          </div>
        ) : (
          mainHeaderSection
        )} */}
    </div>
  );
};

export default IntroSection;
