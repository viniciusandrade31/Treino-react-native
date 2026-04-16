import { StyleSheet, Text, View } from "react-native";
import { Budget } from "../../types/budget";
import { colors } from "../../constants/colors";
import { spacing } from "../../constants/spacing";
import StatusBadge from "../StatusBadge";
import AppButton from "../AppButton";
import { formatCurrency } from "../../utils/currency";


interface BudgetCardProps {
	budget: Budget;
	onEdit: () => void;
	onDuplicate: () => void;
	onDelete: () => void;
}

export default function BudgetCard({ budget, onEdit, onDuplicate, onDelete }: BudgetCardProps) {
	const subtotal = budget.items.reduce((acc, item) => acc + item.quantity * item.unitPrice, 0);

	const total = subtotal - (budget.discount || 0);

	return (
		<View style={styles.card}>
			<View style={styles.header}>
				<Text style={styles.title} numberOfLines={2}>
					{budget.title}
				</Text>
				<StatusBadge status={budget.status} />
			</View>

			<Text style={styles.client}>Cliente</Text>
			<Text style={styles.clientValue}>{budget.client}</Text>

			<View style={styles.divider} />

			<View style={styles.footer}>
				<Text style={styles.totalLabel}>Valor total</Text>
				<Text style={styles.totalValue}>{formatCurrency(total)}</Text>
			</View>

			<View style={styles.actions}>
				<AppButton title="Editar" onPress={onEdit} variant="secondary" />
				<AppButton title="Duplicar" onPress={onDuplicate} variant="secondary" />
				<AppButton title="Excluir" onPress={onDelete} variant="danger" />
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	card: {
		backgroundColor: colors.surface,
		borderRadius: 16,
		borderWidth: 1,
		borderColor: colors.border,
		padding: spacing.lg,
		marginBottom: spacing.md,
	},

	header: {
		flexDirection: "row",
		justifyContent: "space-between",
		gap: spacing.md,
		marginBottom: spacing.md,
	},

	title: {
		flex: 1,
		fontFamily: "Lato_700Bold",
		fontSize: 14,
		color: colors.text,
	},

	client: {
		fontFamily: "Lato_400Regular",
		fontSize: 10,
		color: colors.textLight,
		marginBottom: 2,
	},

	clientValue: {
		fontFamily: "Lato_400Regular",
		fontSize: 12,
		color: colors.textSecondary,
	},

	divider: {
		height: 1,
		backgroundColor: colors.border,
		marginVertical: spacing.md,
	},

	footer: {
		marginBottom: spacing.md,
	},

	totalLabel: {
		fontFamily: "Lato_400Regular",
		fontSize: 10,
		color: colors.textLight,
	},

	totalValue: {
		fontFamily: "Lato_700Bold",
		fontSize: 14,
		color: colors.text,
		marginTop: 2,
	},

	actions: {
		gap: spacing.sm,
	},
});
