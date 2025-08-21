import { CSSProperties, forwardRef, ReactNode } from "react";
import { MuiSection } from "./style";


export type SectionProps = {
  className?: string;
  children: ReactNode;
  maxWidth?: string;
  style?: CSSProperties;
  justifyContent?: "start" | "center" | "end";
};

export const Section = forwardRef<HTMLDivElement, SectionProps>(
  ({ children, className, maxWidth = "1480px", style = {}, justifyContent = "center" }, ref) => {
    return (
      <MuiSection
        style={{
          ...style,
          display: "flex",
          justifyContent,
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

Section.displayName = 'Section';
