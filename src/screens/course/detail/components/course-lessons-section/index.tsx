import React from "react";

import { Font } from "../../../../../../src/lib";

import { CourseModuleResponse, LessonResponse } from "../../../../../../src/client";

import { CourseLessons } from "../course-lessons";
import { ModuleSelector } from "../module-selector";

import * as S from "./styles";

interface CourseLessonsSectionProps {
  modules?: CourseModuleResponse[];
  lessons: LessonResponse[];
  selectedModuleId?: number;
  isModalVisible: boolean;
  isLoadingLessons: boolean;
  hasLessons: boolean;
  onModuleSelectorPress: () => void;
  onModuleSelect: (moduleId: number) => void;
  onModalClose: () => void;
  onLessonPress?: (lesson: LessonResponse) => void;
}

export function CourseLessonsSection({
  modules,
  lessons,
  hasLessons,
  selectedModuleId,
  isLoadingLessons,
  onLessonPress,
  onModuleSelectorPress,
}: CourseLessonsSectionProps) {
  return (
    <S.Container>
      <Font fontSize={18} weight="Bold" color="#fff" style={S.title}>
        Aulas
      </Font>

      <ModuleSelector
        modules={modules}
        selectedModuleId={selectedModuleId}
        onPress={onModuleSelectorPress}
      />

      {selectedModuleId && (
        <CourseLessons
          lessons={lessons}
          isLoading={isLoadingLessons}
          hasLessons={hasLessons}
          onLessonPress={onLessonPress}
        />
      )}
    </S.Container>
  );
}
