import React from "react";
import { ScrollView } from "react-native";

import { Font } from "../../../../src/lib";
import { CourseCategoryGroupResponse } from "../../../../src/client";

import { CourseCard } from "./course-card";

import * as S from "./styles";

export function CourseCategory({ categoryName, courses }: CourseCategoryGroupResponse) {
  if (!courses || courses.length === 0) {
    return null;
  }

  return (
    <S.Container>
      {categoryName && (
        <Font fontSize={20} weight="Bold" color="#fff" style={S.titleStyle}>
          {categoryName || "-"}
        </Font>
      )}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={S.scrollContent}
      >
        {courses.map((course) => (
          <CourseCard key={course.id || course.guid} course={course} />
        ))}
      </ScrollView>
    </S.Container>
  );
}
