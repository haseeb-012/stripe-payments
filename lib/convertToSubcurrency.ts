export const convertToSubcurrency = (amount: number): number => {
	// For simplicity, we assume currency is always 'usd' in this example.
	// In a real-world scenario, you would handle different currencies accordingly.
	return Math.round(amount * 100);
};