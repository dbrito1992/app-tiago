import React, { useState, useCallback, useMemo } from "react";
import {
  TouchableOpacity,
  StyleSheet,
  Keyboard,
  View,
  Pressable,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import Animated, { FadeIn, FadeOut, Layout } from "react-native-reanimated";

import { InputControl } from "../input-control";
import { useInputStyles } from "../input-styles";
import { useSafeFormApi } from "../../context";
import { useStore } from "zustand";

import { Font } from "../../../font";
import { BottomSheet } from "../../../bottom-sheet";

import type { CommonFieldProps } from "../types";

// ============================================
// Types
// ============================================

export type SelectOption<T = any> = {
  label: string;
  value: T;
};

export type SelectProps<T = any> = CommonFieldProps & {
  /** Lista de opções para seleção */
  options: SelectOption<T>[];
  /** Título do bottom sheet */
  title?: string;
  /** Função para extrair a key do item (default: item.value) */
  getItemKey?: (item: SelectOption<T>) => string;
  /** Função para extrair o label do item (default: item.label) */
  getItemLabel?: (item: SelectOption<T>) => string;
  /** Callback quando uma opção é selecionada */
  onSelect?: (option: SelectOption<T>) => void;
};

// ============================================
// Select Component
// ============================================

export const Select = React.memo(function Select<T = any>(props: SelectProps<T>) {
  return (
    <InputControl {...props}>
      <SelectTrigger {...props} />
    </InputControl>
  );
}) as <T = any>(props: SelectProps<T>) => any;

// ============================================
// Select Trigger (o botão que abre o sheet)
// ============================================

const SelectTrigger = React.memo(function SelectTrigger<T = any>({
  name,
  options,
  placeholder = "Selecione uma opção",
  title = "Selecione",
  disabled,
  readOnly,
  styles: customStylesProp,
  getItemKey = (item) => String(item.value),
  getItemLabel = (item) => item.label,
  onSelect,
  onChange,
}: SelectProps<T>) {
  const [visible, setVisible] = useState(false);
  const customStyles = useInputStyles({ styles: customStylesProp });
  
  // Usar seletor específico para evitar re-renders desnecessários
  const formApi = useSafeFormApi();
  const value = useStore(formApi, (s) => s.values[name]);
  const setValue = useStore(formApi, (s) => s.setValue);

  // Encontra a opção selecionada
  const selectedOption = useMemo(() => 
    options.find((opt) => opt.value === value),
    [options, value]
  );
  
  const displayText = selectedOption
    ? getItemLabel(selectedOption)
    : placeholder;

  // Handlers
  const handleOpen = useCallback(() => {
    if (disabled || readOnly) return;
    Keyboard.dismiss();
    setVisible(true);
  }, [disabled, readOnly]);

  const handleClose = useCallback(() => {
    setVisible(false);
  }, []);

  const handleSelect = useCallback(
    (option: SelectOption<T>) => {
      setValue(name, option.value);
      if (onChange) {
        onChange(option.value, { 
          setValue: (v: any) => setValue(name, v), 
          setError: () => {} 
        });
      }
      onSelect?.(option);
      handleClose();
    },
    [setValue, name, onChange, onSelect, handleClose]
  );

  const triggerStyle = useMemo(() => [styles.trigger, customStyles], [customStyles]);

  return (
    <>
      {/* Trigger Button */}
      <TouchableOpacity
        onPress={handleOpen}
        disabled={disabled || readOnly}
        style={triggerStyle}
        activeOpacity={0.7}
      >
        <Font
          fontSize={14}
          color={selectedOption ? "#fff" : "rgba(255,255,255,0.5)"}
          style={styles.triggerText}
        >
          {displayText}
        </Font>
        <Ionicons name="chevron-down" size={20} color="rgba(255,255,255,0.6)" />
      </TouchableOpacity>

      {/* Options Sheet */}
      <SelectSheet
        visible={visible}
        onClose={handleClose}
        title={title}
        options={options}
        selectedValue={value}
        getItemKey={getItemKey}
        getItemLabel={getItemLabel}
        onSelect={handleSelect}
      />
    </>
  );
}) as <T = any>(props: SelectProps<T>) => any;

// ============================================
// Select Sheet (lista de opções)
// ============================================

type SelectSheetProps<T> = {
  visible: boolean;
  onClose: () => void;
  title: string;
  options: SelectOption<T>[];
  selectedValue?: T;
  getItemKey: (item: SelectOption<T>) => string;
  getItemLabel: (item: SelectOption<T>) => string;
  onSelect: (option: SelectOption<T>) => void;
};

function SelectSheet<T>({
  visible,
  onClose,
  title,
  options,
  selectedValue,
  getItemKey,
  getItemLabel,
  onSelect,
}: SelectSheetProps<T>) {
  // Calcula o snapPoint baseado no número de opções
  const snapPoint = useMemo(() => {
    const baseHeight = 0.15; // Header + padding
    const itemHeight = 0.08; // Altura aproximada de cada item
    const calculated = baseHeight + (options.length * itemHeight);
    return Math.min(calculated, 0.7); // Máximo 70% da tela
  }, [options]);

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title={title}
      snapPoint={snapPoint}
    >
      <Animated.ScrollView 
        style={styles.optionsScrollView}
        contentContainerStyle={styles.optionsList}
        showsVerticalScrollIndicator={false}
        bounces={true}
        overScrollMode="never"
      >
        {options.map((item, index) => {
          const isSelected = item.value === selectedValue;
          return (
            <Animated.View
              key={getItemKey(item)}
              entering={FadeIn.delay(index * 30).duration(200)}
              layout={Layout.springify()}
            >
              <Pressable
                onPress={() => onSelect(item)}
                style={({ pressed }) => [
                  styles.optionItem,
                  isSelected && styles.optionItemSelected,
                  pressed && styles.optionItemPressed,
                ]}
              >
                <Font
                  fontSize={16}
                  weight={isSelected ? "Bold" : "Regular"}
                  color={isSelected ? "#fff" : "rgba(255, 255, 255, 0.8)"}
                >
                  {getItemLabel(item)}
                </Font>
                {isSelected && (
                  <Animated.View entering={FadeIn.duration(150)}>
                    <Ionicons name="checkmark-circle" size={22} color="#4CAF50" />
                  </Animated.View>
                )}
              </Pressable>
            </Animated.View>
          );
        })}
      </Animated.ScrollView>
    </BottomSheet>
  );
}

// ============================================
// Styles
// ============================================

const styles = StyleSheet.create({
  trigger: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingVertical: 14,
    flex: 1,
  },
  triggerText: {
    flex: 1,
  },
  optionsScrollView: {
    flex: 1,
  },
  optionsList: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 24,
    gap: 4,
  },
  optionItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: "transparent",
  },
  optionItemSelected: {
    backgroundColor: "rgba(255, 255, 255, 0.08)",
  },
  optionItemPressed: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
  },
});
