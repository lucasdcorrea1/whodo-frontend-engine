import React from "react";
import { Slot } from "@measured/puck";
import { Section } from "../../components/Section";
import { PuckComponent } from "@measured/puck";


export type TemplateProps = {
  template: string;
  children: Slot;
};

export const Template: PuckComponent<TemplateProps> = ({
  children: Children,
}) => {
  return (
    <Section>
      <Children />
    </Section>
  );
};

export default Template;
