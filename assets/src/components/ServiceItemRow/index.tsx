import { StyleSheet, Text, View } from "react-native";
import { ServiceItem } from "../../types/budget";
import { colors } from "../../constants/colors";
import { spacing } from "../../constants/spacing";
import { formatCurrency } from "../../utils/currency";

interface ServiceItemRowProps {
	item: ServiceItem;
}

export default function ServiceItemRow({ item }: ServiceItemRowProps) {
	const totalItem = item.quantity * item.unitPrice;

	return (
		<View style={styles.container}>
			<Text style={styles.description}>{item.description}</Text>
			<Text style={styles.info}>Qtd: {item.quantity}</Text>
			<Text style={styles.info}>Valor unitário: {formatCurrency(item.unitPrice)}</Text>
			<Text style={styles.total}>Total do item: {formatCurrency(totalItem)}</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		backgroundColor: colors.card,
		borderWidth: 1,
		borderColor: colors.border,
		borderRadius: 12,
		padding: spacing.md,
		marginBottom: spacing.sm,
	},
	description: {
		fontWeight: "bold",
		fontSize: 16,
		color: colors.text,
		marginBottom: spacing.xs,
	},
	info: {
		color: colors.textSecondary,
		marginBottom: spacing.xs,
	},
	total: {
		marginTop: spacing.sm,
		fontWeight: "bold",
		color: colors.text,
	},
});
