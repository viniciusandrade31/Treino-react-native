import { Pressable, StyleSheet, Text } from "react-native";
import { colors } from "../../constants/colors";
import { spacing } from "../../constants/spacing";

interface AppButtonProps {
	title: string;
	onPress: () => void;
	variant?: "primary" | "secondary" | "danger";
}

export default function AppButton({ title, onPress, variant = "primary" }: AppButtonProps) {
	return (
		<Pressable onPress={onPress} style={({ pressed }) => [styles.button, styles[variant], pressed && styles.pressed]}>
			<Text style={[styles.text, styles[`${variant}Text` as keyof typeof styles]]}>{title}</Text>
		</Pressable>
	);
}

const styles = StyleSheet.create({
	button: {
		minHeight: 36,
		paddingHorizontal: spacing.lg,
		borderRadius: 999,
		justifyContent: "center",
		alignItems: "center",
	},

	primary: {
		backgroundColor: colors.primary,
	},
	secondary: {
		backgroundColor: colors.primaryLight,
	},
	danger: {
		backgroundColor: colors.dangerLight,
	},

	text: {
		fontFamily: "Lato_700Bold",
		fontSize: 12,
	},

	primaryText: {
		color: colors.white,
	},
	secondaryText: {
		color: colors.primary,
	},
	dangerText: {
		color: colors.danger,
	},

	pressed: {
		opacity: 0.85,
	},
});
