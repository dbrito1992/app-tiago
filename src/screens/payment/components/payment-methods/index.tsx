import { StyleSheet, View } from "react-native";

import Ionicons from "react-native-vector-icons/Ionicons";

import { CreditCard } from "../../../../../src/components/credit-card";
import { Font, useWatch, useZeti } from "../../../../../src/lib";

export function PaymentMethods() {
    const paymentMethod = useWatch("paymentMethod");
    const { theme } = useZeti();
    const primaryColor = theme?.primaryColor;

    if (paymentMethod === "card") {
        return (
            <View style={styles.container}>
                <CreditCard />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.pixContainer}>
                <View style={[styles.pixIconWrapper, { backgroundColor: `${primaryColor}15` }]}>
                    <Ionicons name="qr-code" size={32} color={primaryColor} />
                </View>
                
                <Font fontSize={18} weight="Bold" color="#fff" style={styles.pixTitle}>
                    Pagamento Instantâneo
                </Font>
                
                <Font fontSize={13} color="#888" style={styles.pixDescription}>
                    Após confirmar, você receberá um QR Code para realizar o pagamento via PIX
                </Font>

                <View style={styles.pixBenefits}>
                    <View style={styles.benefitItem}>
                        <Ionicons name="flash" size={16} color="#4CAF50" />
                        <Font fontSize={12} color="#999">Aprovação imediata</Font>
                    </View>
                    <View style={styles.benefitItem}>
                        <Ionicons name="shield-checkmark" size={16} color="#4CAF50" />
                        <Font fontSize={12} color="#999">100% seguro</Font>
                    </View>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        gap: 20,
    },
    pixContainer: {
        alignItems: "center",
        padding: 28,
        backgroundColor: "rgba(255, 255, 255, 0.02)",
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "rgba(255, 255, 255, 0.06)",
    },
    pixIconWrapper: {
        width: 72,
        height: 72,
        borderRadius: 36,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 16,
    },
    pixTitle: {
        marginBottom: 8,
    },
    pixDescription: {
        textAlign: "center",
        lineHeight: 20,
        marginBottom: 20,
    },
    pixBenefits: {
        flexDirection: "row",
        gap: 24,
    },
    benefitItem: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
    },
});