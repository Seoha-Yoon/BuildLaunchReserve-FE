export interface ConfirmModalType {
  headerTitle: string;
  mainContent: string[];
  handleModalClose: React.MouseEventHandler<HTMLButtonElement>;
  handleModalConfirm: React.MouseEventHandler<HTMLButtonElement>;
}
