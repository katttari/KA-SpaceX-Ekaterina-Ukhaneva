import { Card, Flex, Title, Text, Image } from "@mantine/core";
import { CustomButton } from "../ui/CustomButton";
import type { LaunchCardProps } from "../types/types";
import { useCheckingImgSrc } from "../hooks/useCheckingImgSrc";
import defaultPatch from "..//assets/default-patch.png";

export const LaunchCard = ({
  imgSrc,
  name,
  rocketName,
  onClick,
}: LaunchCardProps) => {
  const { isFallback, checkingImgSrc } = useCheckingImgSrc(imgSrc);

  return (
    <Card
      shadow="sm"
      padding="md"
      radius="md"
      withBorder
      miw="250px"
      aria-label="launch-card"
    >
      <Flex
        gap="md"
        justify="space-between"
        align="center"
        direction="column"
        h="100%"
        pt="20px"
      >
        <Image
          src={isFallback || !imgSrc ? defaultPatch : imgSrc}
          alt={name}
          maw="110px"
          fit="contain"
          mb="20px"
          onLoad={checkingImgSrc}
        />

        <Title order={2} fz="18px">
          {name}
        </Title>

        <Text c="gray.6" fz="18px" mb="25px">
          {rocketName}
        </Text>

        <CustomButton onClick={onClick} />
      </Flex>
    </Card>
  );
};
