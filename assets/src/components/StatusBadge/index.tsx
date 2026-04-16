import { StyleSheet, Text, View } from "react-native";
import { BudgetStatus } from "../../types/budget";
import { colors } from "../../constants/colors";

interface StatusBadgeProps {
	status: BudgetStatus;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
	const labelMap: Record<BudgetStatus, string> = {
		pendente: "Pendente",
		aprovado: "Aprovado",
		recusado: "Recusado",
		concluido: "Concluído",
	};

	return (
		<View style={[styles.badge, styles[status]]}>
			<Text style={[styles.text, styles[`${status}Text` as keyof typeof styles]]}>{labelMap[status]}</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	badge: {
		paddingHorizontal: 10,
		height: 22,
		borderRadius: 999,
		justifyContent: "center",
		alignItems: "center",
		alignSelf: "flex-start",
	},

	text: {
		fontFamily: "Lato_700Bold",
		fontSize: 10,
	},

	pendente: {
		backgroundColor: colors.infoLight,
	},
	pendenteText: {
		color: colors.infoDark,
	},

	aprovado: {
		backgroundColor: colors.successLight,
	},
	aprovadoText: {
		color: colors.successDark,
	},

	recusado: {
		backgroundColor: colors.dangerLight,
	},
	recusadoText: {
		color: colors.dangerDark,
	},

	concluido: {
		backgroundColor: colors.primaryLight,
	},
	concluidoText: {
		color: colors.primary,
	},
});
