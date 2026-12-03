import { Box, Card, CloseButton, Group, Title } from "@mantine/core";
import { createPortal } from "react-dom";
import type { LaunchModalProps } from "../../types/types";

export const LaunchModal = ({ children, onClose, title }: LaunchModalProps) => {
  const modalRoot = document.getElementById("modal-root");

  if (!modalRoot) {
    return null;
  }

  return createPortal(
    <Box
      pos="fixed"
      inset={0}
      bg="rgba(0, 0, 0, 0.65)"
      onClick={onClose}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: 16,
      }}
      aria-label="launch-modal"
    >
      <Card
        w="700px"
        mah="600px"
        shadow="sm"
        padding="md"
        radius="md"
        withBorder
        style={{ overflowY: "auto" }}
        onClick={(e) => e.stopPropagation()}
      >
        <Group justify="space-between" mb="md">
          <Title order={2} fw={600} size="lg">
            {title}
          </Title>
          <CloseButton onClick={onClose} aria-label="close-modal"/>
        </Group>
        {children}
      </Card>
    </Box>,
    modalRoot,
  );
};
