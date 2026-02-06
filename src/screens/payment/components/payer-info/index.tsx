import React, { useEffect } from "react";
import {
    View,
    StyleSheet,
    TouchableOpacity,
} from "react-native";

import Ionicons from "react-native-vector-icons/Ionicons";

import {
    Font,
    Input,
    InputMask,
    InputCep,
    InputCpfCnpj,
    useZeti,
    useWatch,
    useFieldSetter,
} from "../../../../../src/lib";

interface PayerInfoProps {
    onPayerTypeChange?: (payerType: "self" | "other") => void;
}

export function PayerInfo({ onPayerTypeChange }: PayerInfoProps) {
    const { theme } = useZeti();
    const primaryColor = theme?.primaryColor;

    const payerType = useWatch("payerType") as "self" | "other" | undefined;
    const setPayerType = useFieldSetter("payerType");

    const isSelf = payerType === "self" || !payerType;
    const isOther = payerType === "other";

    useEffect(() => {
        if (payerType && onPayerTypeChange) {
            onPayerTypeChange(payerType);
        }
    }, [payerType, onPayerTypeChange]);

    const handleSelectSelf = () => {
        setPayerType("self");
        onPayerTypeChange?.("self");
    };

    const handleSelectOther = () => {
        setPayerType("other");
        onPayerTypeChange?.("other");
    };

    return (
        <View style={styles.container}>
            <Font fontSize={14} weight="SemiBold" color="#888" style={styles.sectionLabel}>
                DADOS DO PAGADOR
            </Font>

            <View style={styles.optionsContainer}>
                <TouchableOpacity
                    style={[
                        styles.option,
                        isSelf && styles.optionSelected,
                        isSelf && { borderColor: primaryColor },
                    ]}
                    onPress={handleSelectSelf}
                    activeOpacity={0.7}
                >
                    <View style={[
                        styles.iconWrapper,
                        isSelf && { backgroundColor: `${primaryColor}20` },
                    ]}>
                        <Ionicons
                            name="person"
                            size={22}
                            color={isSelf ? primaryColor : "#666"}
                        />
                    </View>
                    <View style={styles.optionContent}>
                        <Font
                            fontSize={15}
                            weight={isSelf ? "Bold" : "SemiBold"}
                            color={isSelf ? "#fff" : "#999"}
                        >
                            Usar meus dados
                        </Font>
                        <Font fontSize={11} color="#666">
                            Dados da sua conta
                        </Font>
                    </View>
                    <View style={[
                        styles.radioOuter,
                        isSelf && { borderColor: primaryColor },
                    ]}>
                        {isSelf && (
                            <View style={[styles.radioInner, { backgroundColor: primaryColor }]} />
                        )}
                    </View>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[
                        styles.option,
                        isOther && styles.optionSelected,
                        isOther && { borderColor: primaryColor },
                    ]}
                    onPress={handleSelectOther}
                    activeOpacity={0.7}
                >
                    <View style={[
                        styles.iconWrapper,
                        isOther && { backgroundColor: `${primaryColor}20` },
                    ]}>
                        <Ionicons
                            name="people"
                            size={22}
                            color={isOther ? primaryColor : "#666"}
                        />
                    </View>
                    <View style={styles.optionContent}>
                        <Font
                            fontSize={15}
                            weight={isOther ? "Bold" : "SemiBold"}
                            color={isOther ? "#fff" : "#999"}
                        >
                            Outra pessoa
                        </Font>
                        <Font fontSize={11} color="#666">
                            Informar dados do pagador
                        </Font>
                    </View>
                    <View style={[
                        styles.radioOuter,
                        isOther && { borderColor: primaryColor },
                    ]}>
                        {isOther && (
                            <View style={[styles.radioInner, { backgroundColor: primaryColor }]} />
                        )}
                    </View>
                </TouchableOpacity>
            </View>

            {isOther && <PayerForm />}
        </View>
    );
}

function PayerForm() {
    return (
        <View style={styles.formContainer}>
            <View style={styles.formHeader}>
                <Ionicons name="information-circle-outline" size={16} color="#888" />
                <Font fontSize={12} color="#888">
                    Preencha os dados de quem realizará o pagamento
                </Font>
            </View>

            <View style={styles.formFields}>
                <Input
                    name="payerName"
                    label="Nome completo"
                    placeholder="Nome do pagador"
                />

                <Input
                    name="payerEmail"
                    label="E-mail"
                    placeholder="email@exemplo.com"
                    keyboardType="email-address"
                    autoCapitalize="none"
                />

                <View style={styles.row}>
                    <View style={styles.rowHalf}>
                        <InputCpfCnpj
                            name="payerDocument"
                            label="CPF/CNPJ"
                        />
                    </View>
                    <View style={styles.rowHalf}>
                        <InputMask
                            name="payerPhone"
                            label="Celular"
                            placeholder="(00) 00000-0000"
                            mask="phone"
                        />
                    </View>
                </View>

                <InputCep
                    name="payerCep"
                    label="CEP"
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        gap: 12,
    },
    sectionLabel: {
        letterSpacing: 1,
    },
    optionsContainer: {
        gap: 12,
    },
    option: {
        flexDirection: "row",
        alignItems: "center",
        gap: 14,
        padding: 16,
        borderRadius: 12,
        borderWidth: 1.5,
        borderColor: "rgba(255, 255, 255, 0.08)",
        backgroundColor: "rgba(255, 255, 255, 0.02)",
    },
    optionSelected: {
        backgroundColor: "rgba(255, 255, 255, 0.04)",
    },
    iconWrapper: {
        width: 44,
        height: 44,
        borderRadius: 10,
        backgroundColor: "rgba(255, 255, 255, 0.05)",
        alignItems: "center",
        justifyContent: "center",
    },
    optionContent: {
        flex: 1,
        gap: 2,
    },
    radioOuter: {
        width: 22,
        height: 22,
        borderRadius: 11,
        borderWidth: 2,
        borderColor: "rgba(255, 255, 255, 0.2)",
        alignItems: "center",
        justifyContent: "center",
    },
    radioInner: {
        width: 12,
        height: 12,
        borderRadius: 6,
    },
    formContainer: {
        marginTop: 8,
        padding: 16,
        backgroundColor: "rgba(255, 255, 255, 0.02)",
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "rgba(255, 255, 255, 0.06)",
        gap: 16,
    },
    formHeader: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        paddingBottom: 8,
        borderBottomWidth: 1,
        borderBottomColor: "rgba(255, 255, 255, 0.06)",
    },
    formFields: {
        gap: 4,
    },
    row: {
        flexDirection: "row",
        gap: 12,
    },
    rowHalf: {
        flex: 1,
    },
    rowLarge: {
        flex: 2,
    },
    rowSmall: {
        flex: 1,
    },
});
