import { useState, type SyntheticEvent } from "react";

export const useCheckingImgSrc = (imgSrc?: string | null) => {
  const [isFallback, setIsFallback] = useState(!imgSrc);

  const checkingImgSrc = (e: SyntheticEvent<HTMLImageElement>) => {
    const { naturalWidth, naturalHeight } = e.currentTarget;

    if (naturalWidth === 0 || (naturalWidth === 240 && naturalHeight === 240)) {
      setIsFallback(true);
    }
  };

  return { isFallback, checkingImgSrc };
};
