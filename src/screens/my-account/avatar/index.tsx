import { StyleSheet, View } from "react-native";
import { Font, Image, useZeti } from "../../../../src/lib";

export function UserAvatar({
    user,
}: {
    user: { firstName?: string; lastName?: string; avatar?: string; imagem?: string | null };
}) {
    const zeti = useZeti();

    const primaryColor = zeti?.theme?.primaryColor || "";
    const avatarUrl = user.avatar || user.imagem;
    const firstLetter = (user.firstName?.[0] || user.lastName?.[0] || "U").toUpperCase();

    if (avatarUrl) {
        return (
            <Image
                source={{ uri: avatarUrl }}
                style={styles.avatarImage}
                resizeMode="cover"
                fallback={<AvatarFallback firstLetter={firstLetter} primaryColor={primaryColor} />}
            />
        );
    }

    return <AvatarFallback firstLetter={firstLetter} primaryColor={primaryColor} />;
}

function AvatarFallback({
    firstLetter,
    primaryColor
}: {
    firstLetter: string;
    primaryColor: string;
}) {
    return (
        <View style={[styles.avatarPlaceholder, { backgroundColor: primaryColor }]}>
            <Font fontSize={24} weight="Bold" color="#000">
                {firstLetter}
            </Font>
        </View>
    );
}

const styles = StyleSheet.create({
    avatarImage: {
        width: 56,
        height: 56,
        borderRadius: 28,
    },
    avatarPlaceholder: {
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: "center",
        alignItems: "center",
    },
});