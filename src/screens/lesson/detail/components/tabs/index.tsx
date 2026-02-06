import React from "react";
import { ScrollView, TouchableOpacity, View } from "react-native";

import { Font, useZeti } from "../../../../../../src/lib";

import { styles } from "./styles";

export type TabId =
  | "lessons"
  | "overview"
  | "lessonMaterials"
  | "moduleMaterials";

interface Tab {
  id: TabId;
  label: string;
}

const TABS: Tab[] = [
  { id: "lessons", label: "Aulas" },
  { id: "overview", label: "Visão Geral" },
  { id: "lessonMaterials", label: "Materiais da Aula" },
  { id: "moduleMaterials", label: "Materiais do Módulo" },
];

interface LessonTabsProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

export function LessonTabs({ activeTab, onTabChange }: LessonTabsProps) {
  const { theme } = useZeti();
  const primaryColor = theme?.primaryColor;

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <TouchableOpacity
              key={tab.id}
              style={[
                styles.tab,
                isActive && { borderBottomColor: primaryColor },
              ]}
              onPress={() => onTabChange(tab.id)}
              activeOpacity={0.7}
            >
              <Font
                fontSize={14}
                weight={isActive ? "SemiBold" : "Regular"}
                color={isActive ? primaryColor : "#fff"}
                style={isActive ? styles.tabTextActive : styles.tabText}
              >
                {tab.label}
              </Font>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

export type { TabId as LessonTabId };
