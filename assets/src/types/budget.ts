export type BudgetStatus = "pendente" | "aprovado" | "recusado" | "concluido";

export interface ServiceItem {
	id: string;
	description: string;
	quantity: number;
	unitPrice: number;
}

export interface Budget {
	id: string;
	title: string;
	client: string;
	status: BudgetStatus;
	items: ServiceItem[];
	discount?: number;
	createdAt?: string;
	updatedAt?: string;
}
