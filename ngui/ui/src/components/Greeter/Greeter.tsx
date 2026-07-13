import { ReactNode } from "react";
import { Stack, Typography } from "@mui/material";
import Grid from "@mui/material/Grid";
import { useTheme } from "@mui/material/styles";
import { FormattedMessage, useIntl } from "react-intl";
import anomalyDetectionToAvoidBudgetOverruns from "assets/welcome/anomaly-detection-to-avoid-budget-overruns.svg";
import cloudResourceUsageCostTransparency from "assets/welcome/cloud-resource-usage-cost-transparency.svg";
import finopsCloudCostOptimization from "assets/welcome/finops-cloud-cost-optimization.svg";
import finopsReadinessMaturityAssessment from "assets/welcome/finops-readiness-maturity-assessment.svg";
import geoNetworkTrafficCostMap from "assets/welcome/geo-network-traffic-cost-map.svg";
import itEnvironmentManagement from "assets/welcome/it-environment-management.svg";
import nordsternLogo from "assets/logo/nordstern-digital-logo.jpeg";
import SubTitle from "components/SubTitle";
import TopAlertWrapper from "components/TopAlertWrapper";
import { ALERT_TYPES } from "components/TopAlertWrapper/constants";
import { useIsDownMediaQuery } from "hooks/useMediaQueries";
import { SPACING_2, SPACING_1 } from "utils/layouts";
import useStyles from "./Greeter.styles";

type GreeterProps = {
  content: ReactNode;
};

const ImagesWithCaptions = () => {
  const intl = useIntl();
  const { classes, cx } = useStyles();

  return (
    <div className={classes.imagesWithCaptions}>
      {[
        { caption: "optscale.welcome.caption1", src: finopsCloudCostOptimization },
        { caption: "optscale.welcome.caption2", src: cloudResourceUsageCostTransparency },
        { caption: "optscale.welcome.caption3", src: anomalyDetectionToAvoidBudgetOverruns },
        { caption: "optscale.welcome.caption4", src: finopsReadinessMaturityAssessment },
        { caption: "optscale.welcome.caption5", src: itEnvironmentManagement },
        { caption: "optscale.welcome.caption6", src: geoNetworkTrafficCostMap },
      ].map(({ caption, src }, index) => (
        <div key={caption} className={classes.listRow}>
          <img
            src={src}
            alt={intl.formatMessage({ id: caption })}
            data-test-id={`img_banner_${index}`}
            className={classes.image}
          />
          <SubTitle dataTestId={`img_banner_caption_${index}`} color="white" className={cx(classes.caption)}>
            <FormattedMessage id={caption} />
          </SubTitle>
        </div>
      ))}
    </div>
  );
};

const Greeter = ({ content }: GreeterProps) => {
  const { classes, cx } = useStyles();
  const theme = useTheme();
  const isDownMd = useIsDownMediaQuery("md");

  return (
    <>
      <TopAlertWrapper blacklistIds={[ALERT_TYPES.DATA_SOURCES_ARE_PROCESSING, ALERT_TYPES.DATA_SOURCES_PROCEEDED]} />
      <Grid container className={classes.root}>
        {/* LHS — full height, dark panel with 6 feature icons */}
        <Grid
          item
          md={6}
          xs={12}
          className={cx(classes.leftSideGrid, classes.centeredFlexColumnDirection)}
          sx={{ padding: theme.spacing(SPACING_2), order: isDownMd ? 1 : 0 }}
        >
          <ImagesWithCaptions />
        </Grid>

        {/* RHS — full height, light panel with login form */}
        <Grid
          item
          md={6}
          xs={12}
          className={cx(classes.rightSideGrid, classes.centeredFlexColumnDirection)}
          sx={{ padding: theme.spacing(SPACING_2), order: 0 }}
        >
          <Stack className={classes.wrapper} spacing={SPACING_1}>
            <div>
              <img
                src={nordsternLogo}
                alt="Nordstern-Digital"
                data-test-id="img_logo"
                style={{ width: 80, height: 80, objectFit: "contain" }}
              />
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 700,
                  color: "#1E40AF",
                  letterSpacing: "-0.5px",
                  fontFamily: "Inter, sans-serif",
                  mt: 1,
                }}
              >
                Nordstern-Digital
              </Typography>
            </div>
            <div>{content}</div>
          </Stack>
        </Grid>
      </Grid>
    </>
  );
};

export default Greeter;
