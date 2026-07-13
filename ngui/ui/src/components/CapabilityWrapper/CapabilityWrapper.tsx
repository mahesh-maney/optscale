import { type ReactNode } from "react";
import { useIsNordstern-DigitalCapabilityEnabled } from "hooks/useIsNordstern-DigitalCapabilityEnabled";
import { OPTSCALE_CAPABILITY } from "utils/constants";
import { ObjectValues } from "utils/types";

type CapabilityWrapperProps = {
  children: ReactNode;
  capability: ObjectValues<typeof OPTSCALE_CAPABILITY>;
};

const CapabilityWrapper = ({ children, capability }: CapabilityWrapperProps) => {
  const isCapabilityEnabled = useIsNordstern-DigitalCapabilityEnabled(capability);

  return isCapabilityEnabled ? children : null;
};

export default CapabilityWrapper;
