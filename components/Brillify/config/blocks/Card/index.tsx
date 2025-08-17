import React from "react";
import { ComponentConfig } from "@measured/puck";
import { withLayout, WithLayout } from "../../components/Layout";


export type CardProps = WithLayout<{
  title: string;
  description: string;
  icon?: string;
  mode: "flat" | "card";
}>;

const CardInner: ComponentConfig<CardProps> = {
  fields: {
    title: { type: "text" },
    description: { type: "textarea" },
    // icon: {
    //   type: "select",
    //   options: iconOptions,
    // },
    mode: {
      type: "radio",
      options: [
        { label: "card", value: "card" },
        { label: "flat", value: "flat" },
      ],
    },
  },
  defaultProps: {
    title: "Title",
    description: "Description",
    icon: "Feather",
    mode: "flat",
  },
  render: ({ title, icon, description, mode }) => {
    return (
      <div>
        <div>
          {/* <div className={getClassName("icon")}>{icon && icons[icon]}</div> */}

          <div>{title}</div>
          <div>{description}</div>
        </div>
      </div>
    );
  },
};

export const Card = withLayout(CardInner);
