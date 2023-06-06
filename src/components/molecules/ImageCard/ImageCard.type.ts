import React from "react";

export interface ImageCardProps {
  title: string;
  src: string;
  onClick: React.MouseEventHandler<HTMLDivElement>;
}
