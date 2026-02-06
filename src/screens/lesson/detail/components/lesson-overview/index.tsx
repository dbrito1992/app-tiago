import React from "react";
import { View, ScrollView } from "react-native";

import Ionicons from "react-native-vector-icons/Ionicons";

import { Font, useZeti } from "../../../../../../src/lib";
import { LessonResponse } from "../../../../../../src/client";

import { styles } from "./styles";

interface LessonOverviewProps {
  lesson?: LessonResponse;
}

export function LessonOverview({ lesson }: LessonOverviewProps) {
   const { theme } = useZeti();
    const primaryColor = theme?.primaryColor;

  if (!lesson) {
    return (
      <View style={styles.emptyContainer}>
        <Font fontSize={14} color="#666">
          Informações não disponíveis
        </Font>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Font fontSize={20} weight="Bold" color="#fff" style={styles.title}>
        {lesson.title}
      </Font>

      {lesson.description && (
        <View style={styles.descriptionContainer}>
          <Font fontSize={14} color="#ccc" style={styles.description}>
            {lesson.description}
          </Font>
        </View>
      )}

      <View style={styles.metaContainer}>
        {lesson.durationFormatted && (
          <View style={styles.metaItem}>
            <Ionicons name="time-outline" size={18} color={primaryColor} />
            <Font fontSize={13} color="#fff">
              {lesson.durationFormatted}
            </Font>
          </View>
        )}
        
        {lesson.difficultyLevelName && (
          <View style={styles.metaItem}>
            <Ionicons name="speedometer-outline" size={18} color={primaryColor} />
            <Font fontSize={13} color="#fff">
              {lesson.difficultyLevelName}
            </Font>
          </View>
        )}

        {lesson.lessonTypeName && (
          <View style={styles.metaItem}>
            <Ionicons name="videocam-outline" size={18} color={primaryColor} />
            <Font fontSize={13} color="#fff">
              {lesson.lessonTypeName}
            </Font>
          </View>
        )}
      </View>

      {lesson.teacherComment && (
        <View style={[styles.descriptionContainer, { marginTop: 20 }]}>
          <Font fontSize={12} color={primaryColor} weight="SemiBold" style={{ marginBottom: 8 }}>
            Comentário do Professor
          </Font>
          <Font fontSize={14} color="#ccc" style={styles.description}>
            {lesson.teacherComment}
          </Font>
        </View>
      )}
    </ScrollView>
  );
}
