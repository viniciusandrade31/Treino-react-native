import { Budget } from "../types/budget";

export const mockBudgets: Budget[] = [
	{
		id: "1",
		title: "Reforma da Cozinha",
		client: "Maria Silva",
		status: "pendente",
		discount: 100,
		items: [
			{
				id: "1",
				description: "Pintura",
				quantity: 2,
				unitPrice: 300,
			},
			{
				id: "2",
				description: "Instalação elétrica",
				quantity: 1,
				unitPrice: 500,
			},
		],
	},
	{
		id: "2",
		title: "Manutenção de Ar Condicionado",
		client: "Carlos Souza",
		status: "aprovado",
		discount: 50,
		items: [
			{
				id: "1",
				description: "Limpeza completa",
				quantity: 1,
				unitPrice: 250,
			},
		],
	},
];
