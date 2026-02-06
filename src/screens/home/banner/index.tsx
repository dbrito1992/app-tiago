import React from "react";

import Ionicons from "react-native-vector-icons/Ionicons"

import { FileSystemType, parseJSON, useRouter } from "../../../../src/lib";
import { Banner, BannerButton, BannerItem } from "../../../../src/components";
import { CourseCategoryGroupResponsePaginatedResponse, CourseResponse } from "../../../../src/client";

interface BannerProps {
  fit?: boolean;
  aspectRatio?: number;
  data: CourseCategoryGroupResponsePaginatedResponse;
}

export function HomeBanner({ data, fit, aspectRatio }: BannerProps) {
  const router = useRouter();

  const courses =
    data?.items?.reduce<CourseResponse[]>((acc, item) => {
      if (!item?.courses?.length) return acc;

      return [...acc, ...item?.courses];
    }, []) || [];

  if (!courses || courses.length === 0) {
    return null;
  }

  const bannerItems: BannerItem[] = courses.map((course) => {
    const fileSystemType = parseJSON(course.jsonContent)
      ?.thumbnail?.[0] as FileSystemType;

    const thumbnail = fileSystemType?.url;
    const thumbnailMobile = fileSystemType?.mobile?.[0]?.url || thumbnail;


    const description = course.description 
      ? course.description.substring(0, 100) + (course.description.length > 100 ? "..." : "")
      : undefined;

    const buttons: BannerButton[] = [
      {
        text: "Assistir",
        icon: <Ionicons name="play" size={15} color="#000" />,
        onClick: () => router.navigate("course", { guid: course.guid }),
        variantName: "default",
        conditionToRender: (bannerItem: any) => !!bannerItem?.isAccessGranted
      },
      {
        text: "Saiba mais",
        icon: <Ionicons name="information-circle-outline" size={15} color="#fff" />,
        onClick: () => router.navigate("course", { guid: course.guid }),
        variantName: "opacity",
      },
    ];

    return {
      ...course,
      imageUrl: thumbnailMobile,
      title: course.title || "",
      description,
      buttons,
    };
  });

  return (
    <Banner
      items={bannerItems}
      fit={fit}
      aspectRatio={aspectRatio}
    />
  );
}
