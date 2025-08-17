import { CSSProperties, forwardRef, ReactNode } from "react";
import { MuiSection } from "./style";


export type SectionProps = {
  className?: string;
  children: ReactNode;
  maxWidth?: string;
  style?: CSSProperties;
};

export const Section = forwardRef<HTMLDivElement, SectionProps>(
  ({ children, className, maxWidth = "1480px", style = {} }, ref) => {
    return (
      <MuiSection
        style={{
          ...style,
        }}
        ref={ref}
      >
        <div style={{ maxWidth }}>
          {children}
        </div>
      </MuiSection>
    );
  }
);
