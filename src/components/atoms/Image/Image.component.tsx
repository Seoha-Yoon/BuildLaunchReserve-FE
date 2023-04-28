import {styled} from "@mui/material/styles";
import { ImageProps } from "./Image.type";
import React , { FC } from "react";

const ImageView = styled(({ objectFit, ...rest} :ImageProps)=>(
  <img loading="lazy" {...rest} />
))(
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  ({
    ...rest
  }) => {
    const {objectFit} = rest;
    return{
      maxWidth: '100%',
      objectFit,
    };
  },
);

export const Image:FC<ImageProps> = (props) => <ImageView {...props} />;

Image.defaultProps = {
  src: '',
  alt: 'no-img-data',
  width: 'auto',
  height: 'auto',
  loading: 'lazy',
}

export default Image;