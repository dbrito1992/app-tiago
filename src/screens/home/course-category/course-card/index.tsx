import React from "react";
import Ionicons from "react-native-vector-icons/Ionicons";

import { parseJSON, Font, useRouter, FileSystemType } from "../../../../../src/lib";

import { CourseResponse } from "../../../../../src/client";

import * as S from "./styles";

interface CourseCardProps {
  course: CourseResponse;
}

export function CourseCard({ course }: CourseCardProps) {
  const router = useRouter();

  const fileSystemType = parseJSON(course.jsonContent)
    ?.thumbnail?.[0] as FileSystemType;

  const thumbnail = fileSystemType?.url;
  const thumbnailMobile =
    fileSystemType?.mobile?.[0]?.url ||
    thumbnail ||
    course.coverImageUrl ||
    course.imagem;

  const hasAccess = course.isAccessGranted === true;
  const progress = course.userCourseResponse?.progress;

  const handlePress = () => {
    router.push?.(`course`, { guid: course.guid });
  };

  return (
    <S.CardContainer onPress={handlePress}>
      <S.ImageContainer>
        <S.CardImage source={{ uri: thumbnailMobile }} resizeMode="cover" />
        {!hasAccess && (
          <S.CartIcon>
            <Ionicons name="cart" size={16} color="#FFA500" />
          </S.CartIcon>
        )}
      </S.ImageContainer>

      <S.ContentContainer>
        {course.title && (
          <Font fontSize={14} weight="Bold" color="#fff" style={S.titleStyle}>
            {course.title || "-"}
          </Font>
        )}

        {!!(progress && progress > 0) && (
          <S.ProgressContainer>
            <S.ProgressBar>
              <S.ProgressFill progress={progress} />
            </S.ProgressBar>
          </S.ProgressContainer>
        )}
 {(!!course.numberOfModules || !!course.numberOfLessons) && (
          <S.InfoContainer>
            {!!course.numberOfModules && (
              <Font fontSize={12} color="#999">
                {course.numberOfModules} Módulos
              </Font>
            )}
            {!!course.numberOfModules && !!course.numberOfLessons && <S.Dot />}
            {course.numberOfLessons && (
              <Font fontSize={12} color="#999">
                {course.numberOfLessons} Aulas
              </Font>
            )}
          </S.InfoContainer>
        )} 
      </S.ContentContainer>
    </S.CardContainer>
  );
}
