import React from "react";
import { View, TouchableOpacity } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

import { Font, useZeti, formatter } from "../../../../../../src/lib";
import { ModalBottomSheet } from "../../../../../../src/components";

import { styles } from "./styles";

interface AddToCartModalProps {
  visible: boolean;
  onClose: () => void;
  courseName?: string;
  coursePrice?: number;
  onAddToCart: () => void;
  onViewPlans?: () => void;
  isLoading?: boolean;
  isPlan?: boolean;
  isProduct?: boolean;
}

export function AddToCartModal({
  visible,
  onClose,
  courseName,
  coursePrice,
  onAddToCart,
  onViewPlans,
  isLoading = false,
  isPlan = false,
  isProduct = false,
}: AddToCartModalProps) {
  const { theme } = useZeti();
  const primaryColor = theme?.primaryColor;

  const isHybrid = isPlan && isProduct;
  const isPlanOnly = isPlan && !isProduct;
  const isProductOnly = isProduct && !isPlan;

  const handleAddToCart = () => {
    onAddToCart();
    onClose();
  };

  const handleViewPlans = () => {
    onViewPlans?.();
    onClose();
  };

  const getModalTitle = () => {
    if (isHybrid) return "Como deseja adquirir?";
    if (isPlanOnly) return "Curso por Assinatura";
    return "Adicionar ao Carrinho";
  };

  const renderHybridContent = () => (
    <>
      <View style={[styles.iconContainer, { backgroundColor: `${primaryColor}15` }]}>
        <View style={[styles.iconInner, { backgroundColor: `${primaryColor}25` }]}>
          <Ionicons name="options" size={22} color={primaryColor} />
        </View>
      </View>

      <Font fontSize={18} weight="Bold" color="#fff" style={styles.title}>
        Escolha como adquirir
      </Font>

      <Font fontSize={13} color="#a1a1aa" style={styles.subtitle}>
        Este curso pode ser adquirido de duas formas:
      </Font>

      <View style={styles.optionsContainer}>
        <TouchableOpacity
          style={[
            styles.optionCard,
            { borderColor: primaryColor },
            styles.optionCardSelected,
          ]}
          onPress={handleAddToCart}
          disabled={isLoading}
          activeOpacity={0.8}
        >
          <View style={[styles.optionBadge, { backgroundColor: primaryColor }]}>
            <Font fontSize={9} weight="Bold" color="#000">
              COMPRA ÚNICA
            </Font>
          </View>

          <View style={styles.optionHeader}>
            <View style={[styles.optionIconContainer, { backgroundColor: `${primaryColor}20` }]}>
              <Ionicons name="cart" size={18} color={primaryColor} />
            </View>
            <View style={styles.optionTextContainer}>
              <Font fontSize={14} weight="Bold" color="#fff">
                Comprar este curso
              </Font>
              <Font fontSize={16} weight="Bold" color={primaryColor}>
                {formatter.number.formatNumberToCurrency(coursePrice || 0)}
              </Font>
            </View>
          </View>

          <View style={styles.optionDescription}>
            <Font fontSize={12} color="#888">
              Acesso vitalício apenas a este curso
            </Font>
          </View>
        </TouchableOpacity>

        {/* Divisor "ou" */}
        <View style={styles.orDivider}>
          <View style={styles.orLine} />
          <View style={styles.orText}>
            <Font fontSize={11} weight="SemiBold" color="#666">
              OU
            </Font>
          </View>
          <View style={styles.orLine} />
        </View>

        {/* Opção 2: Assinar plano */}
        <TouchableOpacity
          style={styles.optionCard}
          onPress={handleViewPlans}
          activeOpacity={0.8}
        >
          <View style={[styles.optionBadge, { backgroundColor: "#8b5cf6" }]}>
            <Font fontSize={9} weight="Bold" color="#fff">
              ASSINATURA
            </Font>
          </View>

          <View style={styles.optionHeader}>
            <View style={[styles.optionIconContainer, { backgroundColor: "rgba(139, 92, 246, 0.2)" }]}>
              <Ionicons name="ribbon" size={18} color="#8b5cf6" />
            </View>
            <View style={styles.optionTextContainer}>
              <Font fontSize={14} weight="Bold" color="#fff">
                Assinar um plano
              </Font>
              <Font fontSize={12} color="#8b5cf6" weight="SemiBold">
                Acesso a múltiplos cursos
              </Font>
            </View>
          </View>

          <View style={styles.optionDescription}>
            <Font fontSize={12} color="#888">
              Acesso a este e outros cursos com uma única assinatura
            </Font>
          </View>
        </TouchableOpacity>
      </View>

      {/* Botão cancelar */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={onClose}
          activeOpacity={0.7}
        >
          <Font fontSize={13} weight="Regular" color="#a1a1aa">
            Continuar navegando
          </Font>
        </TouchableOpacity>
      </View>
    </>
  );

  // Renderiza o conteúdo para modo apenas plano
  const renderPlanOnlyContent = () => (
    <>
      {/* Ícone */}
      <View style={[styles.iconContainer, { backgroundColor: "rgba(139, 92, 246, 0.15)" }]}>
        <View style={[styles.iconInner, { backgroundColor: "rgba(139, 92, 246, 0.25)" }]}>
          <Ionicons name="ribbon" size={22} color="#8b5cf6" />
        </View>
      </View>

      {/* Título */}
      <Font fontSize={18} weight="Bold" color="#fff" style={styles.title}>
        Curso exclusivo para assinantes
      </Font>

      {/* Subtítulo */}
      <Font fontSize={13} color="#a1a1aa" style={styles.subtitle}>
        Assine um plano para ter acesso a este e outros cursos exclusivos.
      </Font>

      {/* Card do curso */}
      <View style={styles.courseCard}>
        <View style={styles.courseCardHeader}>
          <View style={[styles.courseImagePlaceholder, { backgroundColor: "rgba(139, 92, 246, 0.15)" }]}>
            <Ionicons name="book" size={20} color="#8b5cf6" />
          </View>
          <View style={styles.courseInfo}>
            <Font fontSize={14} weight="SemiBold" color="#fff" numberOfLines={2}>
              {courseName || "Curso"}
            </Font>
            <Font fontSize={11} color="#666">
              Disponível apenas por assinatura
            </Font>
          </View>
        </View>

        <View style={styles.priceRow}>
          <Font fontSize={12} color="#a1a1aa">
            Tipo de acesso
          </Font>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
            <Ionicons name="ribbon" size={14} color="#8b5cf6" />
            <Font fontSize={13} weight="SemiBold" color="#8b5cf6">
              Plano de Assinatura
            </Font>
          </View>
        </View>
      </View>

      {/* Botões */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={[
            styles.primaryButton,
            { backgroundColor: "#8b5cf6" },
          ]}
          onPress={handleViewPlans}
          activeOpacity={0.8}
        >
          <Ionicons name="ribbon" size={18} color="#fff" />
          <Font fontSize={14} weight="SemiBold" color="#fff">
            Ver Planos Disponíveis
          </Font>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={onClose}
          activeOpacity={0.7}
        >
          <Font fontSize={13} weight="Regular" color="#a1a1aa">
            Continuar navegando
          </Font>
        </TouchableOpacity>
      </View>
    </>
  );

  // Renderiza o conteúdo para modo apenas produto
  const renderProductOnlyContent = () => (
    <>
      {/* Ícone */}
      <View style={[styles.iconContainer, { backgroundColor: `${primaryColor}15` }]}>
        <View style={[styles.iconInner, { backgroundColor: `${primaryColor}25` }]}>
          <Ionicons name="cart" size={22} color={primaryColor} />
        </View>
      </View>

      {/* Título */}
      <Font fontSize={18} weight="Bold" color="#fff" style={styles.title}>
        Deseja adicionar ao carrinho?
      </Font>

      {/* Subtítulo */}
      <Font fontSize={13} color="#a1a1aa" style={styles.subtitle}>
        Adicione este curso ao carrinho para finalizar a compra
      </Font>

      {/* Card do curso */}
      <View style={styles.courseCard}>
        <View style={styles.courseCardHeader}>
          <View style={[styles.courseImagePlaceholder, { backgroundColor: `${primaryColor}15` }]}>
            <Ionicons name="book" size={20} color={primaryColor} />
          </View>
          <View style={styles.courseInfo}>
            <Font fontSize={14} weight="SemiBold" color="#fff" numberOfLines={2}>
              {courseName || "Curso"}
            </Font>
            <Font fontSize={11} color="#666">
              Acesso completo ao conteúdo
            </Font>
          </View>
        </View>

        {coursePrice !== undefined && (
          <View style={styles.priceRow}>
            <Font fontSize={12} color="#a1a1aa">
              Valor
            </Font>
            <Font fontSize={16} weight="Bold" color={primaryColor}>
              {formatter.number.formatNumberToCurrency(coursePrice)}
            </Font>
          </View>
        )}
      </View>

      {/* Botões */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={[
            styles.primaryButton,
            { backgroundColor: primaryColor },
            isLoading && styles.primaryButtonDisabled,
          ]}
          onPress={handleAddToCart}
          disabled={isLoading}
          activeOpacity={0.8}
        >
          <Ionicons name="cart" size={18} color="#000" />
          <Font fontSize={14} weight="SemiBold" color="#000">
            {isLoading ? "Adicionando..." : "Adicionar e Comprar"}
          </Font>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={onClose}
          activeOpacity={0.7}
        >
          <Font fontSize={13} weight="Regular" color="#a1a1aa">
            Continuar navegando
          </Font>
        </TouchableOpacity>
      </View>
    </>
  );

  return (
    <ModalBottomSheet
      visible={visible}
      onClose={onClose}
      title={getModalTitle()}
      height="auto"
    >
      <View style={styles.container}>
        {isHybrid && renderHybridContent()}
        {isPlanOnly && renderPlanOnlyContent()}
        {isProductOnly && renderProductOnlyContent()}
        {/* Fallback caso nenhum modo seja definido (trata como produto) */}
        {!isHybrid && !isPlanOnly && !isProductOnly && renderProductOnlyContent()}
      </View>
    </ModalBottomSheet>
  );
}
