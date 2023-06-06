import {
  DialogActionsProps,
  DialogProps,
  DialogTitleProps,
  DialogContentProps,
} from "../../atoms";

export interface ModalProps extends DialogProps {
  header?: DialogTitleProps;
  main?: DialogContentProps;
  footer?: DialogActionsProps;
}
