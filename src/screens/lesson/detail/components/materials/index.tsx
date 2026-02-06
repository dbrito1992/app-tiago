import React from "react";
import {
  View,
  ScrollView,
  TouchableOpacity,
  Linking,
  ActivityIndicator,
} from "react-native";

import Ionicons from "react-native-vector-icons/Ionicons";

import { Font, parseJSON, useZeti } from "../../../../../../src/lib";
import { LessonResponse, MetadataRelationResponse } from "../../../../../../src/client";

import { styles } from "./styles";

interface MaterialItem {
  id: string;
  title: string;
  url: string;
  fileType: string;
  size?: string;
}

function getFileIcon(fileType?: string): string {
  if (!fileType) return "document-outline";

  if (fileType.includes("pdf")) return "document-text-outline";
  if (fileType.includes("image")) return "image-outline";
  if (fileType.includes("video")) return "videocam-outline";
  if (fileType.includes("audio")) return "musical-notes-outline";
  if (fileType.includes("zip") || fileType.includes("rar"))
    return "archive-outline";
  if (fileType.includes("word") || fileType.includes("doc"))
    return "document-outline";
  if (fileType.includes("excel") || fileType.includes("sheet"))
    return "grid-outline";
  if (fileType.includes("powerpoint") || fileType.includes("presentation"))
    return "easel-outline";

  return "document-outline";
}

function formatFileSize(bytes?: string): string {
  if (!bytes) return "";

  const size = parseInt(bytes, 10);
  if (isNaN(size)) return "";

  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

function extractMaterialsFromMetadata(
  metadataRelations?: MetadataRelationResponse[],
): MaterialItem[] {
  if (!metadataRelations || metadataRelations.length === 0) return [];

  return metadataRelations
    .filter((relation) => relation.metadata?.url)
    .map((relation) => ({
      id: relation.guid || relation.id?.toString() || Math.random().toString(),
      title: relation.metadata?.title || "Material",
      url: relation.metadata?.url || "",
      fileType: relation.metadata?.fileType || "",
      size: relation.metadata?.length,
    }));
}

function extractMaterialsFromJsonContent(jsonContent?: string): MaterialItem[] {
  const parsed = parseJSON(jsonContent);
  if (!parsed?.materials || !Array.isArray(parsed.materials)) return [];

  return parsed.materials.map((material: any, index: number) => ({
    id: material.id || index.toString(),
    title: material.title || material.name || "Material",
    url: material.url || "",
    fileType: material.fileType || material.type || "",
    size: material.length || material.size,
  }));
}

interface MaterialsListProps {
  materials: MaterialItem[];
  emptyMessage: string;
  isLoading?: boolean;
}

function MaterialsList({
  materials,
  emptyMessage,
  isLoading,
}: MaterialsListProps) {
  const { theme } = useZeti();
  const primaryColor = theme?.primaryColor;

  const handleDownload = async (url: string) => {
    try {
      await Linking.openURL(url);
    } catch (error) {
      console.error("Erro ao abrir material:", error);
    }
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={primaryColor} />
        <Font fontSize={14} color="#666" style={{ marginTop: 12 }}>
          Carregando materiais...
        </Font>
      </View>
    );
  }

  if (materials.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons
          name="folder-open-outline"
          size={48}
          color="#333"
          style={styles.emptyIcon}
        />
        <Font fontSize={14} color="#666">
          {emptyMessage}
        </Font>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {materials.map((material) => (
        <TouchableOpacity
          key={material.id}
          style={styles.materialCard}
          onPress={() => handleDownload(material.url)}
          activeOpacity={0.7}
        >
          <View style={styles.materialIcon}>
            <Ionicons
              name={getFileIcon(material.fileType)}
              size={24}
              color={primaryColor}
            />
          </View>

          <View style={styles.materialInfo}>
            <Font
              fontSize={15}
              weight="SemiBold"
              color="#fff"
              style={styles.materialTitle}
              numberOfLines={1}
            >
              {material.title}
            </Font>
            <View style={styles.materialMeta}>
              {material.fileType && (
                <Font fontSize={12} color="#888">
                  {material.fileType.split("/").pop()?.toUpperCase()}
                </Font>
              )}
              {material.size && (
                <Font fontSize={12} color="#666">
                  • {formatFileSize(material.size)}
                </Font>
              )}
            </View>
          </View>

          <View
            style={[styles.downloadButton, { backgroundColor: primaryColor }]}
          >
            <Ionicons name="download-outline" size={20} color="#000" />
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

// Materiais da Aula
interface LessonMaterialsProps {
  lesson?: LessonResponse;
}

export function LessonMaterials({ lesson }: LessonMaterialsProps) {
  const materialsFromMetadata = extractMaterialsFromMetadata(
    lesson?.metadataRelations,
  );
  const materialsFromJson = extractMaterialsFromJsonContent(
    lesson?.jsonContent,
  );
  const allMaterials = [...materialsFromMetadata, ...materialsFromJson];

  return (
    <MaterialsList
      materials={allMaterials}
      emptyMessage="Nenhum material disponível para esta aula"
    />
  );
}

// Materiais do Módulo
interface ModuleMaterialsProps {
  metadataRelations?: MetadataRelationResponse[];
  isLoading?: boolean;
}

export function ModuleMaterials({
  metadataRelations,
  isLoading,
}: ModuleMaterialsProps) {
  const materials = extractMaterialsFromMetadata(metadataRelations);

  return (
    <MaterialsList
      materials={materials}
      emptyMessage="Nenhum material disponível para este módulo"
      isLoading={isLoading}
    />
  );
}
