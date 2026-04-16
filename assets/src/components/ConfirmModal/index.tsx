import { Modal, StyleSheet, Text, View } from "react-native";
import { colors } from "../../constants/colors";
import { spacing } from "../../constants/spacing";
import AppButton from "../AppButton";

interface ConfirmModalProps {
	visible: boolean;
	title: string;
	message: string;
	onConfirm: () => void;
	onCancel: () => void;
}

export default function ConfirmModal({ visible, title, message, onConfirm, onCancel }: ConfirmModalProps) {
	return (
		<Modal visible={visible} transparent animationType="fade">
			<View style={styles.overlay}>
				<View style={styles.content}>
					<Text style={styles.title}>{title}</Text>
					<Text style={styles.message}>{message}</Text>

					<AppButton title="Cancelar" onPress={onCancel} variant="secondary" />
					<AppButton title="Confirmar" onPress={onConfirm} variant="danger" />
				</View>
			</View>
		</Modal>
	);
}

const styles = StyleSheet.create({
	overlay: {
		flex: 1,
		backgroundColor: "rgba(0,0,0,0.35)",
		justifyContent: "center",
		alignItems: "center",
		padding: spacing.lg,
	},
	content: {
		width: "100%",
		backgroundColor: colors.white,
		borderRadius: 16,
		padding: spacing.lg,
	},
	title: {
		fontSize: 18,
		fontWeight: "bold",
		color: colors.text,
		marginBottom: spacing.sm,
	},
	message: {
		color: colors.textSecondary,
		marginBottom: spacing.md,
	},
});
