import {
  Link,
  Heading,
  Text,
  Modal,
  ModalBody,
  ModalHeader,
  ModalTitle,
  ModalTransition,
  Button,
  ModalFooter,
} from "@forge/react";
import React from "react";
import { IModalProps } from "../types";

const FeedbackForm = () => (
  <Link openNewTab={true} href="https://forms.office.com/r/TUE5xbGQny">
    feedback form
  </Link>
);

const FeedbackEmail = () => (
  <Link
    openNewTab={true}
    href="mailto:prdkit.team+support@gmail.com?subject=App%20Feedback"
  >
    send us an email
  </Link>
);

export const FeedbackModal: React.FC<IModalProps> = ({
  handleClose,
  isOpen,
}) => {
  const handleModalClose = (e: React.MouseEvent | React.KeyboardEvent) => {
    handleClose();
  };
  return (
    <ModalTransition>
      {isOpen && (
        <Modal
          width="small"
          onClose={handleModalClose}
          shouldScrollInViewport={false}
        >
          <ModalHeader>
            <ModalTitle>Feedback</ModalTitle>
          </ModalHeader>
          <ModalBody>
            <Heading as="h4">Let us know what you think!</Heading>
            <Text>
              To share your feedback, use the <FeedbackForm /> or{" "}
              <FeedbackEmail />.
            </Text>
          </ModalBody>
          <ModalFooter>
            <Button appearance="primary" onClick={handleModalClose}>
              Close
            </Button>
          </ModalFooter>
        </Modal>
      )}
    </ModalTransition>
  );
};
