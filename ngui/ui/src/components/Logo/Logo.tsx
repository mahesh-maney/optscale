import Link from "@mui/material/Link";
import { Link as RouterLink } from "react-router-dom";
import nordsternLogo from "assets/logo/nordstern-digital-logo.jpeg";
import { HOME } from "urls";

type LogoProps = {
  dataTestId?: string;
  demo?: boolean;
  active?: boolean;
  white?: boolean;
  width?: string | number;
  height?: string | number;
  size?: string;
};

const Logo = ({
  dataTestId,
  active = false,
  height = "auto",
}: LogoProps) => {
  const h = typeof height === "number" ? height : 40;

  const renderLogo = (
    <span
      data-test-id={dataTestId}
      style={{ display: "inline-flex", alignItems: "center", gap: 8, textDecoration: "none" }}
    >
      <img
        src={nordsternLogo}
        alt="Nordstern-Digital"
        style={{ height: h, width: "auto", objectFit: "contain" }}
      />
      <span
        style={{
          fontFamily: "Inter, sans-serif",
          fontWeight: 700,
          fontSize: h * 0.5,
          color: "#1E40AF",
          letterSpacing: "-0.3px",
          whiteSpace: "nowrap",
        }}
      >
        Nordstern-Digital
      </span>
    </span>
  );

  return active ? (
    <Link component={RouterLink} to={HOME} sx={{ textDecoration: "none" }}>
      {renderLogo}
    </Link>
  ) : (
    renderLogo
  );
};

export default Logo;
