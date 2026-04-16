import { useMemo, useState } from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import AppInput from "../../components/AppInput";
import AppButton from "../../components/AppButton";
import ServiceItemRow from "../../components/ServiceItemRow";
import { colors } from "../../constants/colors";
import { spacing } from "../../constants/spacing";
import { formatCurrency } from "../../utils/currency";

export default function BudgetFormScreen() {
	const [title, setTitle] = useState("");
	const [client, setClient] = useState("");
	const [discount, setDiscount] = useState("0");

	const [items] = useState([
		{ id: "1", description: "Pintura", quantity: 2, unitPrice: 300 },
		{ id: "2", description: "Instalação elétrica", quantity: 1, unitPrice: 500 },
	]);

	const subtotal = useMemo(() => {
		return items.reduce((acc, item) => acc + item.quantity * item.unitPrice, 0);
	}, [items]);

	const discountValue = Number(discount) || 0;
	const total = subtotal - discountValue;

	return (
		<SafeAreaView style={styles.container}>
			<ScrollView contentContainerStyle={styles.content}>
				<Text style={styles.title}>Novo Orçamento</Text>

				<AppInput label="Título" value={title} onChangeText={setTitle} placeholder="Digite o título do orçamento" />

				<AppInput label="Cliente" value={client} onChangeText={setClient} placeholder="Digite o nome do cliente" />

				<AppInput
					label="Desconto"
					value={discount}
					onChangeText={setDiscount}
					placeholder="Digite o desconto"
					keyboardType="numeric"
				/>

				<View style={styles.section}>
					<Text style={styles.sectionTitle}>Serviços</Text>

					{items.map((item) => (
						<ServiceItemRow key={item.id} item={item} />
					))}

					<AppButton title="Adicionar Serviço" onPress={() => {}} variant="secondary" />
				</View>

				<View style={styles.summary}>
					<Text style={styles.summaryTitle}>Resumo Financeiro</Text>
					<Text style={styles.summaryText}>Subtotal: {formatCurrency(subtotal)}</Text>
					<Text style={styles.summaryText}>Desconto: {formatCurrency(discountValue)}</Text>
					<Text style={styles.summaryTotal}>Total: {formatCurrency(total)}</Text>
				</View>

				<AppButton title="Salvar Orçamento" onPress={() => {}} />
			</ScrollView>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: colors.background,
	},
	content: {
		padding: spacing.md,
		paddingBottom: spacing.xl,
	},
	title: {
		fontSize: 28,
		fontWeight: "bold",
		color: colors.text,
		marginBottom: spacing.lg,
	},
	section: {
		marginTop: spacing.lg,
	},
	sectionTitle: {
		fontSize: 20,
		fontWeight: "bold",
		color: colors.text,
		marginBottom: spacing.md,
	},
	summary: {
		backgroundColor: colors.card,
		padding: spacing.md,
		borderRadius: 12,
		borderWidth: 1,
		borderColor: colors.border,
		marginTop: spacing.lg,
	},
	summaryTitle: {
		fontSize: 18,
		fontWeight: "bold",
		marginBottom: spacing.sm,
		color: colors.text,
	},
	summaryText: {
		color: colors.textSecondary,
		marginBottom: spacing.xs,
	},
	summaryTotal: {
		marginTop: spacing.sm,
		fontSize: 18,
		fontWeight: "bold",
		color: colors.text,
	},
});
