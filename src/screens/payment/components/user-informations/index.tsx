import { StyleSheet, TouchableOpacity, View } from "react-native";

import Icon from "react-native-vector-icons/Ionicons";
import { Font, Input, InputCep, InputMask, useFieldSetter, useWatch, useZeti } from "../../../../../src/lib";

export function userInformations() {
    const cardHolderType = useWatch("cardHolderType");
    const setCardHolderType = useFieldSetter("cardHolderType");

    const { theme } = useZeti();
    const primaryColor = theme?.primaryColor;

    return (
        <>
            <View style={styles.holderTypeContainer}>
                <TouchableOpacity
                    style={[
                        styles.holderTypeOption,
                        cardHolderType === "self" && { borderColor: primaryColor },
                    ]}
                    onPress={() => setCardHolderType("self")}
                >
                    <Icon
                        name={cardHolderType === "self" ? "radio-button-on" : "radio-button-off"}
                        size={20}
                        color={cardHolderType === "self" ? primaryColor : "#888"}
                    />
                    <Font fontSize={14} color={cardHolderType === "self" ? primaryColor : "#888"}>
                        Eu sou o titular da conta
                    </Font>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[
                        styles.holderTypeOption,
                        cardHolderType === "other" && { borderColor: primaryColor },
                    ]}
                    onPress={() => setCardHolderType("other")}
                >
                    <Icon
                        name={cardHolderType === "other" ? "radio-button-on" : "radio-button-off"}
                        size={20}
                        color={cardHolderType === "other" ? primaryColor : "#888"}
                    />
                    <Font fontSize={14} color={cardHolderType === "other" ? primaryColor : "#888"}>
                        Informar outro titular
                    </Font>
                </TouchableOpacity>
            </View>

            {cardHolderType === "other" && (
                <View style={styles.otherHolderForm}>
                    <Font fontSize={14} weight="SemiBold" color="#fff" style={styles.otherHolderTitle}>
                        Dados do Titular
                    </Font>

                    <Input
                        name="name"
                        label="Nome Completo"
                        placeholder="Nome completo do titular"
                    />

                    <Input
                        name="email"
                        label="E-mail"
                        placeholder="email@exemplo.com"
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />

                    <View style={styles.addressRow}>
                        <InputMask
                            name="Cpf"
                            label="CPF"
                            placeholder="000.000.000-00"
                            mask="cpf"
                        />
                        <InputMask
                            name="phone"
                            label="Celular"
                            placeholder="(00) 00000-0000"
                            mask="phone"
                        />
                    </View>

                    <InputCep
                        name="zipCode"
                        label="CEP"
                    />
                </View>
            )}
        </>
    );
}

const styles = StyleSheet.create({
    holderTypeContainer: {
        gap: 12,
        marginTop: 16,
    },
    holderTypeOption: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        padding: 16,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: "rgba(255, 255, 255, 0.1)",
        backgroundColor: "rgba(255, 255, 255, 0.03)",
    },
    otherHolderForm: {
        marginTop: 16,
        padding: 16,
        backgroundColor: "rgba(255, 255, 255, 0.03)",
        borderRadius: 8,
        gap: 16,
    },
    otherHolderTitle: {
        marginBottom: 8,
    },
    addressRow: {
        flexDirection: "row",
        gap: 12,
    },
});