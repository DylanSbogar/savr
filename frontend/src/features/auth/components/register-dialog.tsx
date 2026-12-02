import { zodResolver } from "@hookform/resolvers/zod";
import { GoogleLogoIcon, KeyIcon } from "@phosphor-icons/react";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { Controller, useForm } from "react-hook-form";
import { TextMorph } from "torph/react";
import { registerMutation } from "@/api/@tanstack/react-query.gen";
import {
	Button,
	Dialog,
	DialogClose,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
	Field,
	FieldError,
	FieldGroup,
	FieldLabel,
	FieldSeparator,
	Input,
	toast,
} from "@/components/ui";
import { type RegisterSchema, registerSchema, setToken } from "../utils";

interface Props {
	children: React.ReactElement;
}

export const RegisterDialog = ({ children }: Props) => {
	const navigate = useNavigate();

	const form = useForm({
		resolver: zodResolver(registerSchema),
		defaultValues: {
			email: "",
			password: "",
		},
	});

	const register = useMutation({
		...registerMutation(),
		onSuccess: (data) => {
			setToken(data.access_token);
			navigate({ to: "/home" });
		},
		onError: () => {
			toast.add({ type: "error", description: "Uh oh" });
		},
	});

	const onSubmit = (data: RegisterSchema) => {
		register.mutate({
			body: {
				email: data.email,
				password: data.password,
			},
		});
	};

	return (
		<Dialog>
			<DialogTrigger render={children} />
			<DialogContent>
				<form id="register-form" onSubmit={form.handleSubmit(onSubmit)}>
					<DialogHeader>
						<DialogTitle>
							<TextMorph>Sign up for SAVR</TextMorph>
						</DialogTitle>
					</DialogHeader>
					<FieldGroup className="px-4 py-2">
						<Controller
							name="email"
							control={form.control}
							render={({ field, fieldState }) => {
								const isInvalid = fieldState.invalid;
								return (
									<Field data-invalid={isInvalid}>
										<FieldLabel htmlFor="email">Email address</FieldLabel>
										<Input
											{...field}
											id={field.name}
											aria-invalid={isInvalid}
											placeholder="johndoe@mail.com"
											autoComplete="email"
											disabled={register.isPending}
										/>
										{isInvalid && <FieldError errors={[fieldState.error]} />}
									</Field>
								);
							}}
						/>
						<Controller
							name="password"
							control={form.control}
							render={({ field, fieldState }) => {
								const isInvalid = fieldState.invalid;
								return (
									<Field data-invalid={isInvalid}>
										<FieldLabel htmlFor="password">Password</FieldLabel>
										<Input
											{...field}
											type="password"
											id={field.name}
											aria-invalid={isInvalid}
											placeholder="********"
											autoComplete="password"
											disabled={register.isPending}
										/>
										{isInvalid && <FieldError errors={[fieldState.error]} />}
									</Field>
								);
							}}
						/>
						<Controller
							name="passwordConfirmation"
							control={form.control}
							render={({ field, fieldState }) => {
								const isInvalid = fieldState.invalid;
								return (
									<Field data-invalid={isInvalid}>
										<FieldLabel htmlFor="passwordConfirmation">
											Password
										</FieldLabel>
										<Input
											{...field}
											type="password"
											id={field.name}
											aria-invalid={isInvalid}
											placeholder="********"
											autoComplete="password-confirmation"
											disabled={register.isPending}
										/>
										{isInvalid && <FieldError errors={[fieldState.error]} />}
									</Field>
								);
							}}
						/>
						<FieldSeparator className="bg-popover">or</FieldSeparator>
						<Button size="lg" disabled>
							<GoogleLogoIcon />
							<span>Continue with Google</span>
						</Button>
						<Button size="lg" disabled>
							<KeyIcon />
							<span>Continue with Passkey</span>
						</Button>
					</FieldGroup>
					<DialogFooter className="justify-end!">
						<DialogClose
							render={
								<Button variant="outline">
									<span>Cancel</span>
								</Button>
							}
						/>

						<Button
							type="submit"
							form="register-form"
							disabled={
								register.isPending ||
								!form.formState.isValid ||
								!form.formState.isDirty
							}
						>
							Sign up
						</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
};
