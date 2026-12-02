import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Controller, useForm } from "react-hook-form";
import { TransactionType } from "@/api";
import { createTransactionMutation } from "@/api/@tanstack/react-query.gen";
import { ResponsiveDialog } from "@/components/responsive-dialog";
import {
	Button,
	Field,
	FieldError,
	FieldGroup,
	FieldLabel,
	Input,
	Tabs,
	TabsList,
	TabsTrigger,
	toast,
} from "@/components/ui";
import {
	type TransactionsCreateSchema,
	transactionsCreateSchema,
} from "../utils";

interface Props {
	children: React.ReactElement;
}

export const TransactionsCreateDialog = ({ children }: Props) => {
	const createTransaction = useMutation({
		...createTransactionMutation(),
		onSuccess: (data) => {
			toast.add({ type: "", description: "" });
			console.log({ data });
		},
		onError: () => {
			toast.add({ type: "", description: "" });
		},
	});

	const form = useForm({
		resolver: zodResolver(transactionsCreateSchema),
		defaultValues: {
			type: TransactionType.EXPENSE,
			name: "",
			dateTime: new Date().toISOString(),
			amount: 0,
			vendor: "",
			location: "",
			notes: "",
		},
	});

	const onSubmit = (data: TransactionsCreateSchema) => {
		createTransaction.mutate({
			body: {
				name: data.name,
				amount: data.amount,
				dateTime: data.dateTime,
			},
		});
	};

	return (
		<ResponsiveDialog
			title="Create a new transaction"
			description="Something something"
			trigger={children}
			footer={<Button>Create</Button>}
		>
			<form
				id="transactions-create-form"
				onSubmit={form.handleSubmit(onSubmit)}
			>
				<FieldGroup className="px-4 py-2">
					<Controller
						name="type"
						control={form.control}
						render={({ field, fieldState }) => (
							<Field data-invalid={fieldState.invalid}>
								<FieldLabel>Type</FieldLabel>
								<Tabs
									value={field.value}
									onValueChange={(value) =>
										field.onChange(value as TransactionType)
									}
								>
									<TabsList>
										<TabsTrigger value={TransactionType.EXPENSE}>
											Expense
										</TabsTrigger>
										<TabsTrigger value={TransactionType.INCOME}>
											Income
										</TabsTrigger>
									</TabsList>
								</Tabs>
							</Field>
						)}
					/>
					<Controller
						name="name"
						control={form.control}
						render={({ field, fieldState }) => {
							const isInvalid = fieldState.invalid;
							return (
								<Field data-invalid={isInvalid}>
									<FieldLabel htmlFor="name">Name</FieldLabel>
									<Input
										{...field}
										id={field.name}
										aria-invalid={isInvalid}
										placeholder="Video games"
										autoComplete="off"
										disabled={createTransaction.isPending}
									/>
									{isInvalid && <FieldError errors={[fieldState.error]} />}
								</Field>
							);
						}}
					/>
				</FieldGroup>
			</form>
		</ResponsiveDialog>
	);
};

/*<Dialog>
			<DialogTrigger render={children} />
			<DialogContent size="xl">
				<form
					id="transactions-create-form"
					onSubmit={form.handleSubmit(onSubmit)}
				>
					<DialogHeader>
						<DialogTitle>Create a new transaction</DialogTitle>
						<DialogDescription>Something something</DialogDescription>
					</DialogHeader>
					<FieldGroup className="px-4 py-2">
						<Controller
							name="type"
							control={form.control}
							render={({ field, fieldState }) => (
								<Field data-invalid={fieldState.invalid}>
									<FieldLabel>Type</FieldLabel>
									<Tabs
										value={field.value}
										onValueChange={(value) =>
											field.onChange(value as TransactionType)
										}
									>
										<TabsList>
											<TabsTrigger value={TransactionType.EXPENSE}>
												Expense
											</TabsTrigger>
											<TabsTrigger value={TransactionType.INCOME}>
												Income
											</TabsTrigger>
										</TabsList>
									</Tabs>
								</Field>
							)}
						/>
					</FieldGroup>
					<DialogFooter>
						<DialogClose />
						<Button>Create</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>*/
