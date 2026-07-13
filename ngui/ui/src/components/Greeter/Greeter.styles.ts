import { makeStyles } from "tss-react/mui";

const getFormAndMapWrapperClasses = (theme) => {
  const wrapperClass = {
    [theme.breakpoints.down("xl")]: {
      width: 400,
    },
    [theme.breakpoints.down("sm")]: {
      maxWidth: 400,
      width: "100%",
    },
    width: 600,
  };
  return {
    wrapper: wrapperClass,
  };
};

const useStyles = makeStyles()((theme) => ({
  root: {
    height: "100vh",
  },
  centeredFlexColumnDirection: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "column",
    textAlign: "center",
  },
  linkWrapper: {
    width: "100%",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    [theme.breakpoints.down("md")]: {
      justifyContent: "space-around",
    },
  },
  imagesWithCaptions: {
    width: "75%",
    display: "flex",
    flexDirection: "column",
    gap: theme.spacing(4.5),
    [theme.breakpoints.down("lg")]: {
      width: "85%",
    },
  },
  listRow: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing(3.5),
  },
  imageWithCaptionWrapper: {
    alignItems: "center",
    display: "flex",
    flexDirection: "column",
    width: "100%",
  },
  image: {
    width: 100,
    height: 100,
    flexShrink: 0,
    objectFit: "contain",
  },
  caption: {
    textAlign: "left",
    lineHeight: 1.5,
    margin: 0,
    fontSize: "1.25rem",
    fontWeight: 500,
  },
  webIconMargin: {
    marginRight: "0.5rem",
  },
  leftSideGrid: {
    backgroundColor: "#1E293B",
  },
  rightSideGrid: {
    backgroundColor: theme.palette.common.white,
  },
  ...getFormAndMapWrapperClasses(theme),
}));

export default useStyles;
