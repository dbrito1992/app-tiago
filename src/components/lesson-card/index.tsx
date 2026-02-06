import React from "react";
import { Image, TouchableOpacity, View } from "react-native";

import { FileSystemType, Font, parseJSON } from "../../../src/lib";

import type { LessonResponse } from "../../../src/client";

import * as S from "./styles";

interface LessonCardProps extends LessonResponse {
  order: number;
  onPress?: () => void;
}

export function LessonCard({ order, title, durationFormatted, description, jsonContent, onPress }: LessonCardProps) {
  const fileSystemType = parseJSON(jsonContent)?.thumbnail?.[0] as FileSystemType;
  const thumbnail = fileSystemType?.url || fileSystemType?.mobile?.[0]?.url;

  return (
    <TouchableOpacity onPress={onPress} style={S.cardContainer}>
      <View style={S.numberContainer}>
        <Font fontSize={24} weight="Bold" color="#fff">
          {order}
        </Font>
      </View>

      {thumbnail && (
        <View style={S.imageContainer}>
          <Image source={{ uri: thumbnail }} style={S.thumbnail as any} resizeMode="cover" />
          <View style={S.playOverlay}>
            <View style={S.playButton}>
              <Font fontSize={12} color="#000">
                ▶
              </Font>
            </View>
          </View>
        </View>
      )}

      <View style={S.contentContainer}>
        <View style={S.headerContainer}>
          {title && (
            <Font fontSize={16} weight="Bold" color="#fff" style={S.title}>
              {title}
            </Font>
          )}
          {durationFormatted && (
            <Font fontSize={14} color="#999">
              {durationFormatted}
            </Font>
          )}
        </View>

        {description && (
          <Font fontSize={12} color="#ccc" style={S.description}>
            {description}
          </Font>
        )}
      </View>
    </TouchableOpacity>
  );
}
