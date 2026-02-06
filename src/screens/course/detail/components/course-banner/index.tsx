import React from "react";

import Ionicons from "react-native-vector-icons/Ionicons"

import { FileSystemType, parseJSON } from "../../../../../../src/lib";

import { Banner } from "../../../../../../src/components";
import { CourseResponse, LessonResponse } from "../../../../../../src/client";

interface CourseBannerProps {
  course: CourseResponse;
  lastLesson?: LessonResponse;
  onWatchPress?: () => void;
  onContinuePress?: () => void;
}

export function CourseBanner({ course, lastLesson, onWatchPress, onContinuePress }: CourseBannerProps) {

  if (lastLesson) {
    const lessonFileSystemType = parseJSON(lastLesson.jsonContent)
      ?.thumbnail?.[0] as FileSystemType;

    const lessonThumbnail = lessonFileSystemType?.url;
    const lessonThumbnailMobile =
      lessonFileSystemType?.mobile?.[0]?.url ||
      lessonThumbnail;

    const progress = lastLesson.userLessonResponse?.progress;

    return <Banner items={[{
      imageUrl: lessonThumbnailMobile || "",
      title: lastLesson.title || "",
      description: "Continuar de onde parou",
      progress: progress,
      buttons: course.isAccessGranted ? [{
        text: "Continuar",
        icon: <Ionicons name="play" size={16} color="#000" />,
        onClick: onContinuePress || (() => {}),
        variantName: "default",
      }] : [],
    }]} height={250} />;
  }

  // Caso contrário, usa as informações do curso
  const fileSystemType = parseJSON(course.jsonContent)
    ?.thumbnail?.[0] as FileSystemType;

  const thumbnail = fileSystemType?.url;
  const thumbnailMobile =
    fileSystemType?.mobile?.[0]?.url ||
    thumbnail ||
    course.coverImageUrl ||
    course.imagem;


  return <Banner items={[{
    imageUrl: thumbnailMobile || "",
    title: course.title || "",
    buttons: course.isAccessGranted ? [{
      text: "Assistir",
      icon: <Ionicons name="play" size={16} color="#000" />,
      onClick: onWatchPress || (() => {}),
      variantName: "default",
    }] : [],
  }]} height={250} />;
}
