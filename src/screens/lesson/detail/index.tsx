import React, { useState, useEffect } from "react";
import { View, TouchableOpacity, ActivityIndicator } from "react-native";

import Ionicons from "react-native-vector-icons/Ionicons";

import { Font, useRouter, parseJSON, useZeti } from "../../../../src/lib";
import { LessonResponse, CourseModuleResponse } from "../../../../src/client";
import { Layout } from "../../../../src/components";

import { useLessonDetail, useModuleDetail } from "./hooks";
import {
  VideoPlayer,
  LessonTabs,
  TabId,
  AccessDenied,
  LessonOverview,
  LessonMaterials,
  ModuleMaterials,
  LessonsList,
} from "./components";

import { styles } from "./styles";
import { useQueryClient } from "@tanstack/react-query";

type AppRoutes = {
  home: undefined;
  course: { guid: string };
  lesson: { guid: string; courseGuid?: string; modules?: CourseModuleResponse[] };
};

export function LessonDetailScreen() {
  const router = useRouter<AppRoutes, "lesson">();

  const [activeTab, setActiveTab] = useState<TabId>("lessons");
  const [currentLessonGuid, setCurrentLessonGuid] = useState<string | undefined>(
    router.params?.guid
  );

  const {theme} = useZeti()
  const primaryColor = theme?.primaryColor;

  const { lesson, isAccessGranted, isLoadingLesson } = useLessonDetail({ guid: currentLessonGuid });

  const { module, isLoadingModule } = useModuleDetail(lesson?.moduleId);


  useEffect(() => {
    if (router.params?.guid) {
      setCurrentLessonGuid(router.params.guid);
    }
  }, []);

  const modules = router.params?.modules || (module?.courses?.[0] as any)?.modules;
  const queryClient = useQueryClient();
  const handleBack = () => {
    if (router.params?.courseGuid) {
      queryClient.invalidateQueries({queryKey: ["course", router.params?.courseGuid as string]})
      queryClient.invalidateQueries({queryKey: ["lesson-detail", lesson?.id]})

      router.navigate("course", { guid: router.params.courseGuid });
    } else {
      router.navigate("home");
    }
  };

  const handleLessonSelect = (selectedLesson: LessonResponse) => {
    if (selectedLesson.guid && selectedLesson.guid !== currentLessonGuid) {
      setCurrentLessonGuid(selectedLesson.guid);
      setActiveTab("lessons");
    }
  };

  if (isLoadingLesson) {
    return (
      <Layout header={{ disable: true }}>
        <View style={styles.container}>
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={primaryColor} />
            <Font fontSize={14} color="#888" style={{ marginTop: 16 }}>
              Carregando aula...
            </Font>
          </View>
        </View>
      </Layout>
    );
  }

  if (!isAccessGranted) {
    return (
      <Layout header={{ disable: true }}>
        <View style={styles.container}>
          <AccessDenied onBack={() => router.navigate("home")} />
        </View>
      </Layout>
    );
  }

  function RenderTabContent() {
    switch (activeTab) {
      case "lessons":
        return (
          <LessonsList
            modules={modules}
            currentLessonGuid={currentLessonGuid}
            onLessonSelect={handleLessonSelect}
          />
        );
      case "overview":
        return <LessonOverview lesson={lesson} />;
      case "lessonMaterials":
        return <LessonMaterials lesson={lesson} />;
      case "moduleMaterials":
        return (
          <ModuleMaterials
            metadataRelations={module?.metadataRelations}
            isLoading={isLoadingModule}
          />
        );
      default:
        return null;
    }
  };

  console.log(lesson)

  return (
    <Layout
      header={{ disable: true }}
      refreshable
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleBack} activeOpacity={0.7}>
            <Ionicons name="arrow-back" size={22} color="#fff" />
          </TouchableOpacity>
          <View style={styles.headerTitle}>
            <Font fontSize={16} weight="SemiBold" color="#fff" numberOfLines={1}>
              {lesson?.title || "Aula"}
            </Font>
          </View>
        </View>

        <View style={styles.videoContainer}>
          <VideoPlayer
            type="panda-video"
            configurations={{
              videoURL: lesson?.content,
              height: 220,
              lastPosition: lesson?.userLessonResponse?.lastPositionSeconds,
              params: {

                lessonId: lesson?.id
              }
            }}
          />
        </View>

        <View style={styles.lessonInfo}>
          <Font fontSize={18} weight="Bold" color="#fff" style={styles.lessonTitle} numberOfLines={2}>
            {lesson?.title}
          </Font>
          <View style={styles.lessonMeta}>
            {lesson?.durationFormatted && (
              <View style={styles.metaItem}>
                <Ionicons name="time-outline" size={16} color="#888" />
                <Font fontSize={13} color="#888">
                  {lesson.durationFormatted}
                </Font>
              </View>
            )}
            {lesson?.difficultyLevelName && (
              <View style={styles.metaItem}>
                <Ionicons name="speedometer-outline" size={16} color="#888" />
                <Font fontSize={13} color="#888">
                  {lesson.difficultyLevelName}
                </Font>
              </View>
            )}
          </View>
        </View>

        <LessonTabs activeTab={activeTab} onTabChange={setActiveTab} />

        <View style={styles.tabContent}><RenderTabContent  /></View>
      </View>
    </Layout>
  );
}


