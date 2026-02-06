import React from 'react';
import { TouchableOpacity, View } from 'react-native';

import Ionicons from 'react-native-vector-icons/Ionicons';

import { Font } from '../../../src/lib';
import { ModalBottomSheet } from '../modal-bottom-sheet';

import * as S from './styles';

interface Module {
  id?: number;
  name?: string;
}

interface ModuleSelectorModalProps {
  visible: boolean;
  modules: Module[];
  selectedModuleId?: number;
  onSelectModule: (moduleId: number) => void;
  onClose: () => void;
}

export function ModuleSelectorModal({
  visible,
  modules,
  selectedModuleId,
  onSelectModule,
  onClose,
}: ModuleSelectorModalProps) {
  if (!modules || modules.length === 0) {
    return (
      <ModalBottomSheet visible={visible} onClose={onClose} title="Selecione o Módulo">
        <View style={S.emptyContainer}>
          <Font fontSize={14} color="#999">
            Nenhum módulo disponível
          </Font>
        </View>
      </ModalBottomSheet>
    );
  }

  return (
    <ModalBottomSheet visible={visible} onClose={onClose} title="Selecione o Módulo">
      {modules.map((module, moduleIndex) => {
        const isSelected = selectedModuleId === module.id;
        const key = module.id ? `module-${module.id}` : `module-index-${moduleIndex}`;

        return (
          <TouchableOpacity
            key={key}
            style={[
              S.moduleOption,
              isSelected && S.moduleOptionActive,
            ]}
            onPress={() => {
              if (module.id) {
                onSelectModule(module.id);
              }
            }}
            activeOpacity={0.7}
          >
            <Font
              fontSize={16}
              weight={isSelected ? 'Bold' : 'Regular'}
              color="#fff"
            >
              {module.name || `Módulo ${moduleIndex + 1}`}
            </Font>
            {isSelected && (
              <Ionicons name="checkmark" size={20} color="#fff" />
            )}
          </TouchableOpacity>
        );
      })}
    </ModalBottomSheet>
  );
}
