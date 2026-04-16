import { useState } from "react";
import { FlatList, SafeAreaView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import BudgetCard from "../../components/BudgetCard";
import AppButton from "../../components/AppButton";
import ConfirmModal from "../../components/ConfirmModal";
import { mockBudgets } from "../../data/mockBudgets";
import { Budget } from "../../types/budget";
import { colors } from "../../constants/colors";
import { spacing } from "../../constants/spacing";
import { RootStackParamList } from "../../navigation";

type Props = NativeStackScreenProps<RootStackParamList, "BudgetList">;

export default function BudgetListScreen({ navigation }: Props) {
	const [budgets, setBudgets] = useState<Budget[]>(mockBudgets);
	const [selectedBudgetId, setSelectedBudgetId] = useState<string | null>(null);
	const [modalVisible, setModalVisible] = useState(false);

	function handleDeleteRequest(id: string) {
		setSelectedBudgetId(id);
		setModalVisible(true);
	}

	function confirmDelete() {
		setBudgets((prev) => prev.filter((budget) => budget.id !== selectedBudgetId));
		setModalVisible(false);
		setSelectedBudgetId(null);
	}

	return (
		<SafeAreaView style={styles.container}>
			<View style={styles.topRow}>
				<View>
					<Text style={styles.pageTitle}>Orçamentos</Text>
					<Text style={styles.subtitle}>back-end e serviços</Text>
				</View>

				<AppButton title="+ Novo" onPress={() => navigation.navigate("BudgetForm")} />
			</View>

			<View style={styles.searchFake}>
				<Ionicons name="search-outline" size={16} color={colors.textLight} />
				<Text style={styles.searchText}>Título ou cliente</Text>
			</View>

			<FlatList
				data={budgets}
				keyExtractor={(item) => item.id}
				contentContainerStyle={styles.list}
				showsVerticalScrollIndicator={false}
				renderItem={({ item }) => (
					<BudgetCard
						budget={item}
						onEdit={() => navigation.navigate("BudgetForm")}
						onDuplicate={() => {}}
						onDelete={() => handleDeleteRequest(item.id)}
					/>
				)}
			/>

			<ConfirmModal
				visible={modalVisible}
				title="Excluir orçamento"
				message="Tem certeza que deseja excluir este orçamento?"
				onConfirm={confirmDelete}
				onCancel={() => setModalVisible(false)}
			/>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: colors.background,
		paddingHorizontal: spacing.lg,
		paddingTop: spacing.xl,
	},

	topRow: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: spacing.lg,
	},

	pageTitle: {
		fontFamily: "Lato_700Bold",
		fontSize: 18,
		color: colors.primary,
	},

	subtitle: {
		fontFamily: "Lato_400Regular",
		fontSize: 10,
		color: colors.textLight,
		marginTop: 2,
	},

	searchFake: {
		height: 40,
		borderWidth: 1,
		borderColor: colors.border,
		backgroundColor: colors.surface,
		borderRadius: 999,
		paddingHorizontal: spacing.lg,
		flexDirection: "row",
		alignItems: "center",
		gap: spacing.sm,
		marginBottom: spacing.lg,
	},

	searchText: {
		fontFamily: "Lato_400Regular",
		fontSize: 12,
		color: colors.textLight,
	},

	list: {
		paddingBottom: 24,
	},
});
