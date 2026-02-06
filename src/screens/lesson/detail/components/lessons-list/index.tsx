import React, { useEffect, useState } from "react";
import {
  View,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";

import Ionicons from "react-native-vector-icons/Ionicons";

import { Font, useAuthQuery, useZeti } from "../../../../../../src/lib";
import { client, LessonResponse, CourseModuleResponse } from "../../../../../../src/client";
import { ModuleSelectorModal } from "../../../../../../src/components";

import { styles } from "./styles";

interface LessonsListProps {
  modules?: CourseModuleResponse[];
  currentLessonGuid?: string;
  onLessonSelect: (lesson: LessonResponse) => void;
}

export function LessonsList({
  modules,
  currentLessonGuid,
  onLessonSelect,
}: LessonsListProps) {
  const [selectedModuleId, setSelectedModuleId] = useState<number | undefined>(
    undefined,
  );
  const [isModalVisible, setIsModalVisible] = useState(false);

  const { theme } = useZeti();
  const primaryColor = theme?.primaryColor;

  useEffect(() => {
    if (modules && modules.length > 0 && !selectedModuleId) {
      setSelectedModuleId(modules[0].id);
    }
  }, [modules, selectedModuleId]);

  const selectedModule = modules?.find((m) => m.id === selectedModuleId);

  const { data: lessonsData, isLoading: isLoadingLessons } = useAuthQuery({
    queryKey: ["lessons-list", selectedModuleId],
    queryFn: async () => {
      if (!selectedModuleId) return null;
      return client({
        url: "/education/lesson/getByModuleId/{moduleId}",
        method: "get",
        body: {
          params: {
            moduleId: selectedModuleId,
          },
        },
      });
    },
    enabled: !!selectedModuleId,
  });

  const lessons = lessonsData?.item || [];

  const handleModuleSelect = (moduleId: number) => {
    setSelectedModuleId(moduleId);
    setIsModalVisible(false);
  };

  return (
    <View style={styles.container}>
      {/* Seletor de Módulo */}
      {modules && modules.length > 1 && (
        <View style={styles.header}>
          <Font fontSize={14} color="#888">
            Módulo:
          </Font>
          <TouchableOpacity
            // AJUSTE: Aplicando primaryColor na borda do seletor se necessário
            style={[styles.moduleSelectorButton, { borderColor: primaryColor }]}
            onPress={() => setIsModalVisible(true)}
            activeOpacity={0.7}
          >
            <Font
              fontSize={14}
              weight="SemiBold"
              color="#fff"
              numberOfLines={1}
            >
              {(selectedModule as any)?.name || "Selecionar"}
            </Font>
            <Ionicons name="chevron-down" size={18} color={primaryColor} />
          </TouchableOpacity>
        </View>
      )}

      {/* Lista de Aulas */}
      {isLoadingLessons ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={primaryColor} />
          <Font fontSize={14} color="#666" style={{ marginTop: 12 }}>
            Carregando aulas...
          </Font>
        </View>
      ) : lessons.length === 0 ? (
        <View style={styles.emptyContainer}>
          {/* AJUSTE: Ícone vazio com a cor primária ou manter neutro */}
          <Ionicons name="play-circle-outline" size={48} color="#333" />
          <Font fontSize={14} color="#666" style={{ marginTop: 12 }}>
            Nenhuma aula disponível neste módulo
          </Font>
        </View>
      ) : (
        <ScrollView
          style={styles.listContainer}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        >
          {lessons.map((lesson, index) => {
            const isActive = lesson.guid === currentLessonGuid;

            return (
              <TouchableOpacity
                key={lesson.guid || lesson.id}
                style={[
                    styles.lessonItem, 
                    isActive && { ...styles.lessonItemActive, borderColor: primaryColor }
                ]}
                onPress={() => onLessonSelect(lesson)}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.lessonNumber,
                    isActive && { ...styles.lessonNumberActive, backgroundColor: primaryColor },
                  ]}
                >
                  <Font
                    fontSize={14}
                    weight="Bold"
                    color={isActive ? "#000" : "#fff"}
                  >
                    {index + 1}
                  </Font>
                </View>

                <View style={styles.lessonInfo}>
                  <Font
                    fontSize={15}
                    weight={isActive ? "Bold" : "SemiBold"}
                    color="#fff"
                    style={styles.lessonTitle}
                    numberOfLines={2}
                  >
                    {lesson.title}
                  </Font>
                  <View style={styles.lessonMeta}>
                    {lesson.durationFormatted && (
                      <Font fontSize={12} color="#888">
                        {lesson.durationFormatted}
                      </Font>
                    )}
                  </View>
                </View>

                <View
                  style={[
                    styles.playIcon,
                    // AJUSTE: Fundo do ícone Play ativo usa primaryColor
                    isActive && { ...styles.playIconActive, backgroundColor: primaryColor },
                  ]}
                >
                  <Ionicons
                    name={isActive ? "pause" : "play"}
                    size={16}
                    color={isActive ? "#000" : "#fff"}
                  />
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      )}

      <ModuleSelectorModal
        visible={isModalVisible}
        modules={modules || []}
        selectedModuleId={selectedModuleId}
        onSelectModule={handleModuleSelect}
        onClose={() => setIsModalVisible(false)}
      />
    </View>
  );
}