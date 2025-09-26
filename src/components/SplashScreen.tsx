import { Box, Inline, Text, xcss, Strong, Spinner, Icon } from "@forge/react";
import React from "react";

const containerStyles = xcss({
  backgroundColor: "elevation.surface.raised",
  boxShadow: "elevation.shadow.raised",
  padding: "space.200",
  borderRadius: "border.radius",
});

export const SplashScreen = ({ message }) => {
  return (
    <Box xcss={containerStyles}>
      <Inline space="space.050" shouldWrap={false}>
        <Text>
          <Icon
            size="small"
            glyph={message.icon}
            label={message.icon}
            primaryColor="color.icon.information"
          />{" "}
          <Strong>{message.text}</Strong>{" "}
          <Spinner size="medium" label={message.text} />
        </Text>
      </Inline>
    </Box>
  );
};
