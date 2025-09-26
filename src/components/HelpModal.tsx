import {
  Button,
  Heading,
  Link,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  ModalTransition,
  Stack,
  Text,
} from "@forge/react";
import React from "react";
import { IModalProps } from "../types";

export const HelpModal: React.FC<IModalProps> = ({ handleClose, isOpen }) => {
  const handleModalClose = (e: React.MouseEvent | React.KeyboardEvent) => {
    handleClose();
  };
  return (
    <ModalTransition>
      {isOpen && (
        <Modal
          width="small"
          onClose={() => handleClose(false)}
          shouldScrollInViewport={false}
        >
          <ModalHeader>
            <ModalTitle>Help</ModalTitle>
          </ModalHeader>
          <ModalBody>
            <Stack space="space.200">
              <Text>
                PRD Kit generates user stories based on the selected portion of
                your product requirement document. It is most accurate when a
                single feature and its associated requirements is selected.
              </Text>
              <Text>This app uses AI, check for mistakes.</Text>
              <Heading as="h4">Privacy</Heading>
              <Text>
                PRD Kit responses (“Outputs”) are generated based on your text
                selection and the entire confluence page (“Prompts”). We do not
                save or store your Prompts or Outputs. If there is personal
                information on the page, it may be reproduced in the Outputs.
                Your content is not used to improve base models and is not
                shared with any model providers. To understand how the AI
                service provider handles your data, please see our{" "}
                <Link
                  href="https://docs.google.com/document/d/e/2PACX-1vQfQlZFuBs01We_oC1NfMY4MuXxw7zCdjIOrcUq-D4uIL3-jD6M5aDFBz39KT2b2bxJccUE6137e2Ep/pub"
                  openNewTab={true}
                >
                  privacy policy
                </Link>
                {"."}
              </Text>
            </Stack>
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
