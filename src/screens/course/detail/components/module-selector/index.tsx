import React from "react";
import Ionicons from "react-native-vector-icons/Ionicons"

import { Font } from "../../../../../../src/lib";

import { CourseModuleResponse } from "../../../../../../src/client";

import * as S from "./styles";

interface ModuleSelectorProps {
  modules?: CourseModuleResponse[];
  selectedModuleId?: number;
  onPress: () => void;
}

export function ModuleSelector({
  modules,
  selectedModuleId,
  onPress,
}: ModuleSelectorProps) {
 
  const moduleIndex = modules?.findIndex((m) => m.id === selectedModuleId) ?? -1;

  const displayText = selectedModuleId
    ?  `Módulo ${moduleIndex + 1}`
    : "Selecione um módulo";

  const handlePress = () => {
    console.log("ModuleSelector pressed");
    onPress();
  };

  return (
    <S.Container onPress={handlePress}>
      <Font fontSize={14} weight="SemiBold" color="#fff">
        {displayText}
      </Font>
      <Ionicons name="chevron-down" size={20} color="#fff" />
    </S.Container>
  );
}
