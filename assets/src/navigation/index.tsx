import { createNativeStackNavigator } from "@react-navigation/native-stack";
import BudgetListScreen from "../screens/BudgetListScreen";
import BudgetFormScreen from "../screens/BudgetFormScreen";
import { colors } from "../constants/colors";

export type RootStackParamList = {
	BudgetList: undefined;
	BudgetForm: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
	return (
		<Stack.Navigator
			screenOptions={{
				headerShadowVisible: false,
				headerTintColor: colors.text,
				contentStyle: {
					backgroundColor: colors.background,
				},
			}}>
			<Stack.Screen name="BudgetList" component={BudgetListScreen} options={{ title: "Orçamentos" }} />
			<Stack.Screen name="BudgetForm" component={BudgetFormScreen} options={{ title: "Novo orçamento" }} />
		</Stack.Navigator>
	);
}
