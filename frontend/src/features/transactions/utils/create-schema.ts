import { z } from "zod";
import { TransactionType } from "@/api";

export const transactionsCreateSchema = z.object({
	type: z.enum(TransactionType),
	name: z.string().trim().min(1, "Name is required"),
	dateTime: z.iso.datetime({ offset: true }),
	amount: z
		.number()
		.positive("Amount must be greater than 0")
		.refine((v) => Math.abs(v * 100 - Math.round(v * 100)) < 1e-8, {
			message: "Amount can have at most 2 decimal places",
		}),
	vendor: z.string().trim().max(255).optional(),
	location: z
		.string()
		.regex(/^-?\d+(\.\d+)?,\s?-?\d+(\.\d+)?$/, "Expected format: 'lat,lng'")
		.refine(
			(val) => {
				const [lat, lng] = val.split(",").map(Number);
				return Math.abs(lat) <= 90 && Math.abs(lng) <= 180;
			},
			{ message: "Latitude must be within ±90 and longitude within ±180" },
		)
		.optional(),
	notes: z.string().trim().max(1000).optional(),
});

export type TransactionsCreateSchema = z.infer<typeof transactionsCreateSchema>;
