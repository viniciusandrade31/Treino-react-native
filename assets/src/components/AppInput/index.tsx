import { KeyboardTypeOptions, StyleSheet, Text, TextInput, View } from "react-native";
import { colors } from "../../constants/colors";
import { spacing } from "../../constants/spacing";

interface AppInputProps {
	label: string;
	value: string;
	onChangeText: (text: string) => void;
	placeholder?: string;
	keyboardType?: KeyboardTypeOptions;
}

export default function AppInput({ label, value, onChangeText, placeholder, keyboardType = "default" }: AppInputProps) {
	return (
		<View style={styles.container}>
			<Text style={styles.label}>{label}</Text>

			<TextInput
				value={value}
				onChangeText={onChangeText}
				placeholder={placeholder}
				placeholderTextColor={colors.textLight}
				keyboardType={keyboardType}
				style={styles.input}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		marginBottom: spacing.lg,
	},
	label: {
		fontFamily: "Lato_400Regular",
		fontSize: 10,
		color: colors.textSecondary,
		marginBottom: spacing.sm,
	},
	input: {
		height: 40,
		borderWidth: 1,
		borderColor: colors.border,
		borderRadius: 999,
		paddingHorizontal: spacing.lg,
		backgroundColor: colors.surface,
		fontFamily: "Lato_400Regular",
		fontSize: 12,
		color: colors.text,
	},
});
