import React, { useState } from "react";
import { ImageProps, Image as ReactNativeImage, NativeSyntheticEvent, ImageErrorEventData } from "react-native";

type CustomImageProps = ImageProps & {
  fallback?: React.ReactNode;
};

export function Image({ fallback, onError, ...props }: CustomImageProps) {
  const [hasError, setHasError] = useState(false);

  const handleError = (error: NativeSyntheticEvent<ImageErrorEventData>) => {
    setHasError(true);
    onError?.(error);
  };

  if (hasError && fallback) {
    return <>{fallback}</>;
  }

  return <ReactNativeImage {...props} onError={handleError} />;
}
