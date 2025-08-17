import React, { useMemo } from "react";
import { CustomAccordion } from "../../../../../fields/AccordeonField/AccordeonField";
import { TextFields } from "@mui/icons-material";
import TypographyField, { TypographyConfig } from "./TypographyField";

type TypographyFieldWrapperProps = {
  onChange: (value: TypographyConfig) => void;
  value?: TypographyConfig;
  label?: string;
};

const TypographyFieldWrapper = ({
  onChange,
  value,
  label = "Typography",
}: TypographyFieldWrapperProps) => {
  const memoizedTypographyField = useMemo(
    () => <TypographyField onChange={onChange} value={value} />,
    [onChange, value]
  );

  return (
    <CustomAccordion
      label={label}
      icon={<TextFields />}
      panelId={`panel-typography`}
    >
      {memoizedTypographyField}
    </CustomAccordion>
  );
};

export default React.memo(TypographyFieldWrapper); 