import React from "react";
import { Box, SectionMessage, Text } from "@forge/react";

interface IErrorProps {
  errorMessage: string;
}

export const Error = ({ errorMessage }: IErrorProps) => {
  return (
    <SectionMessage appearance="error" title="There was an error">
      <Box xcss={{ minWidth: "368px" }}>
        <Text>{errorMessage}</Text>
      </Box>
    </SectionMessage>
  );
};
