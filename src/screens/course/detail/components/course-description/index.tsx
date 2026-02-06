import React from "react";
import { Font } from "../../../../../../src/lib";

import { CourseResponse } from "../../../../../../src/client";

import * as S from "./styles";

interface CourseDescriptionProps {
  course: CourseResponse;
}

export function CourseDescription({ course }: CourseDescriptionProps) {
  if (!course.description) {
    return null;
  }

  return (
    <S.Container>
      <Font fontSize={14} color="#fff" style={S.description}>
        {course.description}
      </Font>
    </S.Container>
  );
}
