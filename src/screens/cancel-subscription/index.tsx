import React, { useState } from "react";
import { View, StyleSheet, TouchableOpacity, ActivityIndicator } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

import { Font, toast, useAuth, useRouter, useZeti } from "../../../src/lib";
import { client } from "../../../src/client";
import { Layout } from "../../../src/components";

export function CancelSubscriptionScreen() {
    const router = useRouter();
    const { theme } = useZeti();
    const { user, refreshToken, loadUser } = useAuth();
    
    const primaryColor = theme?.primaryColor;

    const [isLoading, setIsLoading] = useState(false);

    const handleCancel = () => {
        router.back();
    };

    const handleConfirmCancel = async () => {
        if (!user?.subscriptionPlanOrder?.id) {
            toast.error("Não foi possível identificar sua assinatura.");
            return;
        }

        try {
            setIsLoading(true);

            await client({
                url: "/billing/subscriptionplans/order/cancel",
                method: "delete",
            });

            toast.success("Assinatura cancelada com sucesso!");

            await refreshToken();
            await loadUser();

            router.back();
        } catch (error: any) {
            console.error("Erro ao cancelar assinatura:", error);

            const errorMessage = error?.message ||
                error?.data?.message ||
                "Erro ao cancelar assinatura. Tente novamente.";

            toast.error(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Layout back minimal title="Cancelar Assinatura">
            <View style={styles.container}>
                <View style={styles.content}>
                    {/* Ícone de Alerta */}
                    <View style={styles.iconContainer}>
                        <Ionicons name="warning" size={64} color="#f44336" />
                    </View>

                    {/* Título */}
                    <Font fontSize={22} weight="Bold" color="#fff" style={styles.title}>
                        Tem certeza que deseja cancelar?
                    </Font>

                    {/* Descrição */}
                    <Font fontSize={14} color="#888" style={styles.description}>
                        Ao cancelar sua assinatura, você perderá acesso a todos os benefícios
                        do seu plano atual. Esta ação não pode ser desfeita.
                    </Font>

                    {/* Lista de consequências */}
                    <View style={styles.consequencesList}>
                        <View style={styles.consequenceItem}>
                            <Ionicons name="close-circle" size={18} color="#f44336" />
                            <Font fontSize={13} color="#ccc">
                                Perda de acesso aos cursos exclusivos
                            </Font>
                        </View>
                        <View style={styles.consequenceItem}>
                            <Ionicons name="close-circle" size={18} color="#f44336" />
                            <Font fontSize={13} color="#ccc">
                                Cancelamento dos benefícios
                            </Font>
                        </View>
                    </View>

                    {user?.subscriptionPlanOrder && (
                        <View style={styles.planInfo}>
                            {user.subscriptionPlanOrder.daysRemaining !== undefined && (
                                <Font fontSize={12} color={primaryColor}>
                                    {user.subscriptionPlanOrder.daysRemaining} dias restantes
                                </Font>
                            )}
                        </View>
                    )}
                </View>

                <View style={styles.buttonsSection}>
                    <TouchableOpacity
                        style={[styles.button, styles.keepButton, { borderColor: primaryColor }]}
                        onPress={handleCancel}
                        activeOpacity={0.8}
                        disabled={isLoading}
                    >
                        <Font fontSize={15} weight="Bold" color={primaryColor}>
                            Manter Assinatura
                        </Font>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.button, styles.confirmCancelButton]}
                        onPress={handleConfirmCancel}
                        activeOpacity={0.8}
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <ActivityIndicator color="#fff" size="small" />
                        ) : (
                            <>
                                <Ionicons name="close-circle" size={18} color="#fff" />
                                <Font fontSize={15} weight="Bold" color="#fff">
                                    Confirmar Cancelamento
                                </Font>
                            </>
                        )}
                    </TouchableOpacity>
                </View>
            </View>
        </Layout>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "rgb(18, 18, 18)",
        justifyContent: "space-between",
    },
    content: {
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 40,
        alignItems: "center",
    },
    iconContainer: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: "rgba(244, 67, 54, 0.1)",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 24,
    },
    title: {
        textAlign: "center",
        marginBottom: 12,
    },
    description: {
        textAlign: "center",
        lineHeight: 22,
        marginBottom: 24,
    },
    consequencesList: {
        width: "100%",
        gap: 12,
        marginBottom: 24,
    },
    consequenceItem: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        backgroundColor: "rgba(244, 67, 54, 0.05)",
        padding: 14,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "rgba(244, 67, 54, 0.15)",
    },
    planInfo: {
        width: "100%",
        backgroundColor: "rgba(255, 255, 255, 0.03)",
        borderRadius: 10,
        padding: 16,
        gap: 4,
        borderWidth: 1,
        borderColor: "rgba(255, 255, 255, 0.08)",
    },
    buttonsSection: {
        padding: 24,
        gap: 12,
    },
    button: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        paddingVertical: 16,
        borderRadius: 10,
    },
    keepButton: {
        backgroundColor: "transparent",
        borderWidth: 2,
    },
    confirmCancelButton: {
        backgroundColor: "#f44336",
    },
});
