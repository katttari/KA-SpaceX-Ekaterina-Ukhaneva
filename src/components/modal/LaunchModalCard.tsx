import { Flex, Image, Text } from "@mantine/core";
import { useCheckingImgSrc } from "../../hooks/useCheckingImgSrc";
import defaultPatch from "..//..//assets/default-patch.png";
import type { LaunchModalCardProps } from "../../types/types";

export const LaunchModalCard = ({
  imgSrc,
  name,
  rocketName,
  details,
}: LaunchModalCardProps) => {
  const { isFallback, checkingImgSrc } = useCheckingImgSrc(imgSrc);

  return (
    <Flex align="center" direction="column">
      <Image
        src={isFallback || !imgSrc ? defaultPatch : imgSrc}
        alt={name}
        w="150px"
        h="150px"
        fit="contain"
        onLoad={checkingImgSrc}
      />
      <Flex
        gap="md"
        justify="space-between"
        align="flex-start"
        direction="column"
        h="100%"
        w="100%"
      >
        <Flex direction="column">
          <Text fz="18px" fw={600}>
            Mission name:{" "}
          </Text>
          <Text fz="18px" c="gray.6">
            {name}
          </Text>
        </Flex>

        <Flex direction="column">
          <Text fz="18px" fw={600}>
            Rocket name:
          </Text>
          <Text fz="18px" c="gray.6">
            {rocketName}
          </Text>
        </Flex>

        {details && (
          <Flex direction="column">
            <Text fz="18px" fw={600}>
              Details:
            </Text>
            <Text fz="18px" c="gray.6">
              {details}
            </Text>
          </Flex>
        )}
      </Flex>
    </Flex>
  );
};
