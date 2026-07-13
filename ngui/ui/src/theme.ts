// Nordstern-Digital Design System
// Modern enterprise FinOps palette — high contrast, clean SaaS aesthetic

import { common } from "@mui/material/colors";
import { createTheme, alpha, darken, lighten } from "@mui/material/styles";
import { isEmptyArray } from "utils/arrays";
import { customResponsiveFontSizes } from "utils/fonts";
import { isEmptyObject } from "utils/objects";

const getLighten = (color, lightenAlpha = 0.2) => lighten(color, lightenAlpha);
const getDarken = (color, darkenAlpha = 0.3) => darken(color, darkenAlpha);

const getWebkitAutofillBackgroundColor = (theme) => lighten(theme.palette.lightBlue.main, 0.9);

export const isMedia = (property) => property.startsWith("@media");

const applyPaletteSettings = (settings) => {
  const isEmptySetting = (name) => isEmptyObject(settings.palette?.[name] ?? {});

  const mergeIfSettingIsNotEmpty = (target, settingName) => ({
    ...target,
    ...(isEmptySetting(settingName) ? {} : settings.palette[settingName]),
  });

  // Deep Indigo Blue — enterprise trust anchor
  const primary = mergeIfSettingIsNotEmpty(
    {
      main: "#1E40AF",
    },
    "primary"
  );

  // Slate — neutral system color
  const info = mergeIfSettingIsNotEmpty(
    {
      main: "#64748B",
      header: common.white,
    },
    "info"
  );

  // Sky Blue — primary CTA / action color
  const secondary = mergeIfSettingIsNotEmpty(
    {
      main: "#0EA5E9",
      contrastText: common.white,
    },
    "secondary"
  );

  // Emerald — savings, positive, cost-down trends
  const success = mergeIfSettingIsNotEmpty(
    {
      main: "#059669",
    },
    "success"
  );

  // Vivid Red — alerts, critical spend anomalies
  const error = mergeIfSettingIsNotEmpty(
    {
      main: "#DC2626",
    },
    "error"
  );

  // Amber — warnings, budget caution
  const warning = mergeIfSettingIsNotEmpty(
    {
      main: "#D97706",
    },
    "warning"
  );

  const text = mergeIfSettingIsNotEmpty(
    {
      primary: "#1E293B",   // Slate 800 — high-contrast readable
      secondary: primary.main,
    },
    "text"
  );

  return {
    primary,
    secondary,
    info,
    success,
    error,
    warning,
    text,
  };
};

const applyChartPaletteSettings = (settings) => {
  const isEmptySetting = (name) => isEmptyArray(settings.chartPalette?.[name] ?? []);

  // Modern vibrant data visualization palette
  const chart = isEmptySetting("chart")
    ? [
        "#0EA5E9", // sky blue
        "#10B981", // emerald
        "#F59E0B", // amber
        "#8B5CF6", // violet
        "#EC4899", // pink
        "#06B6D4", // cyan
        "#EF4444", // red
        "#84CC16", // lime
        "#F97316", // orange
        "#14B8A6", // teal
        "#6366F1", // indigo
        "#A855F7", // purple
      ]
    : settings.chartPalette.chart;

  const monoChart = isEmptySetting("monoChart") ? ["#0EA5E9"] : settings.chartPalette.monoChart;

  return {
    chart,
    monoChart,
  };
};

const applyGoogleMapPaletteSettings = (basicColorsPalette) => [
  {
    elementType: "geometry",
    stylers: [{ color: "#F8FAFC" }],
  },
  {
    elementType: "labels.icon",
    stylers: [{ visibility: "off" }],
  },
  {
    elementType: "labels.text.fill",
    stylers: [{ color: basicColorsPalette.info.main }],
  },
  {
    elementType: "labels.text.stroke",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "administrative",
    elementType: "geometry",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "administrative.land_parcel",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "administrative.neighborhood",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "poi",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "poi",
    elementType: "labels.text",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "road",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "transit",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [{ color: "#CBD5E1" }],
  },
  {
    featureType: "water",
    elementType: "labels.text",
    stylers: [{ visibility: "off" }],
  },
];

export const getThemeSpacingCoefficient = (theme) => {
  const coefficient = theme.spacing(1).match(/[-]?[0-9]+\.?[0-9]*/g);

  if (coefficient !== null) {
    return Number(coefficient[0]);
  }

  return 0;
};

// Main theme config
const getThemeConfig = (settings = {}) => {
  const baseColorsPalette = applyPaletteSettings(settings);
  const { primary, secondary, info, success, error, warning, text } = baseColorsPalette;

  const { chart, monoChart } = applyChartPaletteSettings(settings);

  const googleMapPalette = applyGoogleMapPaletteSettings(baseColorsPalette);

  // Actions
  const ACTION_HOVER = getLighten(info.main, 0.92);
  const ACTION_ACTIVE = primary.main;
  const ACTION_SELECTED = secondary.main;

  // Misc
  const BACKGROUND = "#F1F5F9"; // Slate 100 — clean enterprise bg
  const SKELETON_COLOR = "#E2E8F0"; // Slate 200

  // Refined shadow tokens
  const SHADOW_SM = "0px 1px 3px rgba(15,23,42,0.08), 0px 1px 2px rgba(15,23,42,0.04)";
  const SHADOW_MD = "0px 4px 6px -1px rgba(15,23,42,0.08), 0px 2px 4px -1px rgba(15,23,42,0.04)";
  const SHADOW_LG = "0px 10px 15px -3px rgba(15,23,42,0.08), 0px 4px 6px -2px rgba(15,23,42,0.04)";
  const SHADOW_XL = "0px 20px 25px -5px rgba(15,23,42,0.08), 0px 8px 10px -6px rgba(15,23,42,0.04)";

  return Object.freeze({
    shape: {
      borderRadius: 8,
    },
    typography: {
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      fontWeightLight: 300,
      fontWeightRegular: 400,
      fontWeightMedium: 500,
      fontWeightBold: 600,
      h1: { fontWeight: 700, letterSpacing: "-0.02em" },
      h2: { fontWeight: 700, letterSpacing: "-0.01em" },
      h3: { fontWeight: 600, letterSpacing: "-0.01em" },
      h4: { fontWeight: 600 },
      h5: { fontWeight: 600 },
      h6: { fontWeight: 600 },
      subtitle1: { fontWeight: 500 },
      subtitle2: { fontWeight: 500 },
      body1: { fontWeight: 400 },
      body2: { fontWeight: 400 },
      button: { fontWeight: 500, textTransform: "none" as const, letterSpacing: "0.01em" },
      caption: { fontWeight: 400, color: "#64748B" },
      overline: { fontWeight: 600, letterSpacing: "0.08em" },
      mono: {
        fontFamily: "'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace",
      },
    },
    components: {
      MuiAccordion: {
        styleOverrides: {
          root: {
            boxShadow: SHADOW_SM,
            border: "1px solid rgba(15,23,42,0.06)",
            borderRadius: "8px !important",
            "&:before": {
              display: "none",
            },
            "&.Mui-expanded": {
              margin: "8px 0",
            },
          },
        },
      },
      MuiAccordionSummary: {
        styleOverrides: {
          content: {
            maxWidth: "100%",
            margin: 0,
            "&.Mui-expanded": {
              margin: 0,
            },
          },
          root: {
            "&.Mui-expanded": {
              minHeight: "48px",
            },
          },
        },
      },
      MuiAutocomplete: {
        styleOverrides: {
          option: ({ theme }) => ({
            "&.MuiAutocomplete-option": {
              ...theme.typography.body2,
              "&[aria-selected='true']": {
                backgroundColor: getLighten(secondary.main, 0.85),
                color: getDarken(secondary.main, 0.3),
                fontWeight: 500,
                "&.Mui-focused": {
                  backgroundColor: getLighten(secondary.main, 0.8),
                },
              },
            },
          }),
          paper: {
            boxShadow: SHADOW_LG,
            border: "1px solid rgba(15,23,42,0.06)",
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            boxShadow: "none",
            borderBottom: "1px solid rgba(15,23,42,0.08)",
          },
        },
      },
      MuiButton: {
        defaultProps: {
          size: "small",
          color: "info",
        },
        styleOverrides: {
          root: {
            borderRadius: 8,
            fontWeight: 500,
            letterSpacing: "0.01em",
            textTransform: "none",
          },
          contained: {
            boxShadow: SHADOW_SM,
            "&:hover": {
              boxShadow: SHADOW_MD,
            },
          },
          containedPrimary: {
            background: `linear-gradient(135deg, #1E40AF 0%, #1D4ED8 100%)`,
            "&:hover": {
              background: `linear-gradient(135deg, #1D4ED8 0%, #2563EB 100%)`,
            },
          },
          containedSecondary: {
            background: `linear-gradient(135deg, #0284C7 0%, #0EA5E9 100%)`,
            "&:hover": {
              background: `linear-gradient(135deg, #0369A1 0%, #0284C7 100%)`,
            },
          },
          outlined: {
            borderWidth: "1.5px",
            "&:hover": {
              borderWidth: "1.5px",
              backgroundColor: alpha(primary.main, 0.04),
            },
          },
        },
        variants: [
          {
            props: { variant: "contained", color: "lightYellow" },
            style: ({ theme }) => ({
              color: theme.palette.lightYellow.contrastText,
              "&:hover": {
                backgroundColor: lighten(theme.palette.lightYellow.main, 0.08),
              },
            }),
          },
          {
            props: { variant: "contained", color: "lightBlue" },
            style: ({ theme }) => ({
              color: theme.palette.lightBlue.contrastText,
              "&:hover": {
                backgroundColor: lighten(theme.palette.lightBlue.main, 0.08),
              },
            }),
          },
          {
            props: { variant: "text", color: "info" },
            style: ({ theme }) => ({
              color: theme.palette.text.primary,
            }),
          },
        ],
      },
      MuiButtonGroup: {
        defaultProps: {
          color: "info",
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            boxShadow: SHADOW_SM,
            border: "1px solid rgba(15,23,42,0.06)",
            backgroundImage: "none",
            "&:hover": {
              boxShadow: SHADOW_MD,
            },
          },
        },
      },
      MuiCardHeader: {
        styleOverrides: {
          content: {
            overflow: "hidden",
          },
          title: {
            fontWeight: 600,
            fontSize: "1rem",
          },
          subheader: {
            fontSize: "0.8125rem",
            color: "#64748B",
          },
        },
      },
      MuiCheckbox: {
        defaultProps: {
          color: "secondary",
        },
        styleOverrides: {
          colorSecondary: {
            color: secondary.main,
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            fontWeight: 500,
            fontSize: "0.75rem",
            borderRadius: 6,
          },
          filled: {
            "&.MuiChip-colorSuccess": {
              backgroundColor: getLighten(success.main, 0.85),
              color: getDarken(success.main, 0.2),
            },
            "&.MuiChip-colorError": {
              backgroundColor: getLighten(error.main, 0.85),
              color: getDarken(error.main, 0.1),
            },
            "&.MuiChip-colorWarning": {
              backgroundColor: getLighten(warning.main, 0.85),
              color: getDarken(warning.main, 0.2),
            },
            "&.MuiChip-colorInfo": {
              backgroundColor: getLighten(info.main, 0.85),
              color: getDarken(info.main, 0.2),
            },
          },
        },
      },
      MuiCssBaseline: {
        styleOverrides: (theme) => ({
          "#root": { display: "flex", flexDirection: "column", minHeight: "100vh" },
          "*": {
            scrollbarWidth: "thin",
            scrollbarColor: `${getLighten(info.main, 0.5)} transparent`,
          },
          "*::-webkit-scrollbar": {
            width: "6px",
            height: "6px",
          },
          "*::-webkit-scrollbar-track": {
            background: "transparent",
          },
          "*::-webkit-scrollbar-thumb": {
            backgroundColor: getLighten(info.main, 0.5),
            borderRadius: "3px",
          },
          // https://github.com/mui/material-ui/issues/33519
          "input:-webkit-autofill, input:-webkit-autofill:hover, input:-webkit-autofill:focus, input:-webkit-autofill:active": {
            WebkitBoxShadow: `0 0 0 30px ${getWebkitAutofillBackgroundColor(theme)} inset !important`,
          },
        }),
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            boxShadow: SHADOW_XL,
            borderRadius: 12,
            border: "1px solid rgba(15,23,42,0.06)",
          },
        },
      },
      MuiDialogActions: {
        styleOverrides: {
          root: {
            justifyContent: "center",
            padding: "16px 24px",
          },
        },
      },
      MuiDialogTitle: {
        styleOverrides: {
          root: {
            textAlign: "center",
            fontWeight: 600,
            fontSize: "1.125rem",
          },
        },
      },
      MuiDivider: {
        styleOverrides: {
          root: {
            borderColor: "rgba(15,23,42,0.08)",
          },
        },
      },
      MuiFormControl: {
        defaultProps: {
          margin: "dense",
        },
      },
      MuiFormHelperText: {
        defaultProps: {
          margin: "dense",
        },
        styleOverrides: {
          contained: () => ({
            marginLeft: 0,
            marginRight: 0,
          }),
        },
      },
      MuiIconButton: {
        defaultProps: {
          size: "small",
        },
        styleOverrides: {
          root: {
            marginLeft: 0,
            marginRight: 0,
            padding: 8,
            borderRadius: 8,
            "&:hover": {
              backgroundColor: alpha(info.main, 0.08),
            },
          },
        },
      },
      MuiInputLabel: {
        defaultProps: {
          size: "small",
        },
        styleOverrides: {
          root: {
            fontWeight: 500,
            fontSize: "0.875rem",
          },
        },
      },
      MuiInputBase: {
        defaultProps: {
          size: "small",
        },
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: 8,
            "&:has(> input:-webkit-autofill)": {
              backgroundColor: getWebkitAutofillBackgroundColor(theme),
            },
          }),
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: secondary.main,
            },
          },
          notchedOutline: {
            borderColor: "rgba(15,23,42,0.15)",
          },
        },
      },
      MuiLink: {
        defaultProps: {
          underline: "hover",
        },
        styleOverrides: {
          root: {
            fontWeight: 500,
            color: secondary.main,
            "&:hover": {
              color: getDarken(secondary.main, 0.2),
            },
          },
        },
      },
      MuiLinearProgress: {
        styleOverrides: {
          root: {
            borderRadius: 4,
            height: 6,
            backgroundColor: getLighten(info.main, 0.88),
          },
        },
      },
      MuiSwitch: {
        defaultProps: {
          color: "secondary",
        },
      },
      MuiListItem: {
        defaultProps: {
          dense: true,
        },
        styleOverrides: {
          dense: {
            paddingTop: "0.375rem",
            paddingBottom: "0.375rem",
          },
          root: {
            borderRadius: 6,
            "&.Mui-selected": {
              color: secondary.contrastText,
              backgroundColor: secondary.main,
            },
            "&.Mui-focusVisible": {
              backgroundColor: getLighten(secondary.main, 0.85),
              color: getDarken(secondary.main, 0.3),
            },
          },
        },
      },
      MuiListItemSecondaryAction: {
        styleOverrides: {
          root: {
            right: "0.2rem",
          },
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: {
            boxShadow: SHADOW_LG,
            border: "1px solid rgba(15,23,42,0.06)",
            borderRadius: 10,
          },
        },
      },
      MuiMenuItem: {
        defaultProps: {
          dense: true,
        },
        styleOverrides: {
          root: {
            borderRadius: 6,
            margin: "1px 4px",
            "&.Mui-selected": {
              backgroundColor: getLighten(secondary.main, 0.85),
              color: getDarken(secondary.main, 0.3),
              fontWeight: 500,
              "&.Mui-focusVisible": { backgroundColor: getLighten(secondary.main, 0.8) },
              "&:hover": {
                backgroundColor: getLighten(secondary.main, 0.8),
              },
            },
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
          },
          elevation1: {
            boxShadow: SHADOW_SM,
          },
          elevation2: {
            boxShadow: SHADOW_MD,
          },
          elevation3: {
            boxShadow: SHADOW_LG,
          },
          elevation4: {
            boxShadow: SHADOW_XL,
          },
        },
      },
      MuiSkeleton: {
        styleOverrides: {
          root: {
            backgroundColor: SKELETON_COLOR,
            borderRadius: 6,
          },
        },
      },
      MuiStepLabel: {
        styleOverrides: {
          label: {
            color: text.primary,
            fontWeight: 500,
          },
          labelContainer: {
            color: text.primary,
          },
        },
      },
      MuiTab: {
        styleOverrides: {
          root: {
            minHeight: "3rem",
            fontWeight: 500,
            fontSize: "0.875rem",
            textTransform: "none",
            letterSpacing: "0.01em",
          },
        },
      },
      MuiTabs: {
        styleOverrides: {
          root: {
            minHeight: "2rem",
          },
          indicator: {
            height: 3,
            borderRadius: "3px 3px 0 0",
            backgroundColor: secondary.main,
          },
        },
      },
      MuiTable: {
        defaultProps: {
          size: "small",
        },
      },
      MuiTableHead: {
        styleOverrides: {
          root: {
            backgroundColor: "#F8FAFC",
          },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          head: {
            fontWeight: 600,
            fontSize: "0.75rem",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            color: "#64748B",
            borderBottom: "2px solid rgba(15,23,42,0.08)",
          },
          body: {
            borderBottom: "1px solid rgba(15,23,42,0.06)",
          },
        },
      },
      MuiTableRow: {
        styleOverrides: {
          root: {
            "&:hover": {
              backgroundColor: alpha(info.main, 0.03),
            },
            "&.Mui-selected": {
              backgroundColor: alpha(secondary.main, 0.06),
              "&:hover": {
                backgroundColor: alpha(secondary.main, 0.09),
              },
            },
          },
        },
      },
      MuiTableSortLabel: {
        styleOverrides: {
          root: {
            "&:hover": {
              color: text.primary,
              "> svg:last-child": {
                color: secondary.main,
              },
            },
            "&.Mui-active": {
              color: secondary.main,
            },
          },
        },
      },
      MuiAlert: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            border: "1px solid",
          },
          standardSuccess: {
            backgroundColor: getLighten(success.main, 0.9),
            borderColor: getLighten(success.main, 0.6),
            color: getDarken(success.main, 0.2),
          },
          standardError: {
            backgroundColor: getLighten(error.main, 0.9),
            borderColor: getLighten(error.main, 0.6),
            color: getDarken(error.main, 0.1),
          },
          standardWarning: {
            backgroundColor: getLighten(warning.main, 0.9),
            borderColor: getLighten(warning.main, 0.6),
            color: getDarken(warning.main, 0.2),
          },
          standardInfo: {
            backgroundColor: getLighten(secondary.main, 0.9),
            borderColor: getLighten(secondary.main, 0.6),
            color: getDarken(secondary.main, 0.3),
          },
          action: {
            paddingTop: 0,
          },
        },
      },
      MuiTextField: {
        defaultProps: {
          size: "small",
        },
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            backgroundColor: "#0F172A",
            color: "#F8FAFC",
            fontSize: "0.75rem",
            fontWeight: 500,
            borderRadius: 6,
            padding: "6px 10px",
            boxShadow: SHADOW_MD,
          },
          arrow: {
            color: "#0F172A",
          },
        },
      },
      MuiToolbar: {
        defaultProps: {
          variant: "dense",
        },
        styleOverrides: {
          dense: {
            paddingRight: 0,
          },
        },
      },
      MuiTypography: {
        defaultProps: {
          variant: "body2",
        },
      },
      MuiUseMediaQuery: {
        defaultProps: {
          noSsr: true,
        },
      },
    },
    palette: {
      action: {
        hover: ACTION_HOVER,
        active: ACTION_ACTIVE,
        selected: ACTION_SELECTED,
      },
      primary,
      secondary,
      info,
      success,
      error,
      warning,
      common,
      background: {
        default: BACKGROUND,
        paper: common.white,
      },
      text,
      divider: "rgba(15,23,42,0.08)",
      lightYellow: {
        main: "#FBBF24",
        contrastText: "#78350F",
      },
      lightBlue: {
        main: "#0EA5E9",
        contrastText: common.white,
      },
      gold: {
        main: "#F59E0B",
      },
      silver: {
        main: "#94A3B8",
      },
      bronze: {
        main: "#B45309",
      },
      chart,
      monoChart,
      googleMap: googleMapPalette,
      json: {
        default: text.primary,
        error: error.main,
        background: BACKGROUND,
        background_warning: getLighten(warning.main, 0.92),
        string: getDarken(success.main, 0.1),
        number: getDarken(secondary.main, 0.1),
        colon: info.main,
        keys: primary.main,
        keys_whiteSpace: primary.main,
        primitive: getDarken(warning.main, 0.1),
      },
    },
  });
};

const PDF_THEME = {
  fontSizes: {
    summaryBig: 20,
    summarySmall: 10,
    h1: 17,
    h2: 16,
    text: 12,
    footerNote: 10,
  },
  colors: {
    link: getLighten("#1E40AF"),
  },
  logoWidth: 120,
};

// RI/SP chart palette — aligned with new design system
export const RI_SP_CHART_PALETTE = ["#8B5CF6", "#0EA5E9", "#F59E0B", "#10B981"];

export default (settings = {}) => customResponsiveFontSizes(createTheme(getThemeConfig(settings)), settings);

export { PDF_THEME };
