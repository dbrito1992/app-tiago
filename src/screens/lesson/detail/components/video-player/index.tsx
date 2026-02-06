import React from "react";

import { PandaVideo, PandaVideoProps } from "./panda-video";

type VideoType = "panda-video" | "vimeo" | "youtube";

export interface VideoPlayerProps {
  type: VideoType;
  configurations: PandaVideoProps;
}

export function VideoPlayer({ type, configurations }: VideoPlayerProps) {
  switch (type) {
    case "panda-video":
      return <PandaVideo {...configurations} />;
    
    case "vimeo":
    case "youtube":
    default:
      return <PandaVideo {...configurations} />;
  }
}

export { PandaVideo } from "./panda-video";
export type { PandaVideoProps } from "./panda-video";
