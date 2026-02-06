import React from "react"
import { Text, StyleSheet, View } from "react-native";

import { CommonFieldProps } from "../../types";

export function Label(props: CommonFieldProps & { focused?: boolean; hasError?: boolean }) {

    if(!props.label) {
        return <></>
    }
    
    // Cor mais suave para erros - não muda a label, apenas adiciona indicador sutil
    const labelColor = props.hasError ? "rgba(255, 255, 255, 0.9)" : "rgba(255, 255, 255, 0.7)";

    return (
        <View style={styles.container}>
            <Text style={[styles.label, { color: labelColor }]}>
                {props.label}
            </Text>
            {props.hasError && (
                <View style={styles.errorDot} />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 8,
    },
    label: {
        fontWeight: "600",
        fontSize: 13,
        letterSpacing: 0.3,
    },
    errorDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: "#ff6b6b",
        marginLeft: 6,
    },
});