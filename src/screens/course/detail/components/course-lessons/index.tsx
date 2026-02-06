import React from "react";

import { Font } from "../../../../../../src/lib";
import { LessonResponse } from "../../../../../../src/client";
import { LessonCard } from "../../../../../../src/components";

import * as S from "./styles";

interface CourseLessonsProps {
  lessons: LessonResponse[];
  isLoading: boolean;
  hasLessons: boolean;
  onLessonPress?: (lesson: LessonResponse) => void;
}

export function CourseLessons({
  lessons,
  isLoading,
  hasLessons,
  onLessonPress,
}: CourseLessonsProps) {
  if (isLoading) {
    return (
      <S.EmptyContainer>
        <Font fontSize={14} color="#999">
          Carregando aulas...
        </Font>
      </S.EmptyContainer>
    );
  }

  if (!hasLessons) {
    return (
      <S.EmptyContainer>
        <Font fontSize={14} color="#999">
          Nenhuma aula encontrada
        </Font>
      </S.EmptyContainer>
    );
  }

  return (
    <S.Container>
      {lessons.map((lesson, index) => (
        <LessonCard
          key={lesson.id || lesson.guid}
          {...lesson}
          order={index + 1}
          onPress={() => onLessonPress?.(lesson)}
        />
      ))}
    </S.Container>
  );
}
