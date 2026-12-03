import { Button } from "@mantine/core";

export interface CustomButtonProps {
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export const CustomButton = ({ onClick }: CustomButtonProps) => {
  return (
    <Button
      fz="18px"
      w="100%"
      p="10px"
      mih="45px"
      onClick={onClick}
      aria-label="see-more"
    >
      See more
    </Button>
  );
};
