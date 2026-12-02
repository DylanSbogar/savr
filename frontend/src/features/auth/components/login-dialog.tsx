import { zodResolver } from "@hookform/resolvers/zod";
import {
	AppleLogoIcon,
	GithubLogoIcon,
	GoogleLogoIcon,
	KeyIcon,
} from "@phosphor-icons/react";
import { useMutation } from "@tanstack/react-query";
import { useNavigate, useRouter, useSearch } from "@tanstack/react-router";
import { Controller, useForm } from "react-hook-form";
import { TextMorph } from "torph/react";
import { loginMutation } from "@/api/@tanstack/react-query.gen";
import {
	Alert,
	AlertDescription,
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
import {
	type LoginSchema,
	loginSchema,
	setToken,
	useSessionExpired,
} from "../utils";

interface Props {
	children: React.ReactElement;
}

export const LoginDialog = ({ children }: Props) => {
	const router = useRouter();
	const navigate = useNavigate();
	const sessionExpired = useSessionExpired();
	const { redirect } = useSearch({ strict: false });

	const form = useForm({
		resolver: zodResolver(loginSchema),
		defaultValues: {
			email: "",
			password: "",
		},
	});

	const onSubmit = (data: LoginSchema) => {
		login.mutate({ body: { email: data.email, password: data.password } });
	};

	const login = useMutation({
		...loginMutation(),
		onSuccess: (data) => {
			setToken(data.access_token);
			if (redirect?.startsWith("/") && !redirect.startsWith("//")) {
				router.history.push(redirect);
			} else {
				navigate({ to: "/home" });
			}
		},
		onError: () => {
			toast.add({
				type: "success",
				description: "There was an error whilst logging in",
			});
		},
	});

	return (
		<Dialog>
			<DialogTrigger render={children} />
			<DialogContent>
				<form id="login-form" onSubmit={form.handleSubmit(onSubmit)}>
					<DialogHeader>
						<DialogTitle>
							<TextMorph>Log in to SAVR</TextMorph>
						</DialogTitle>
					</DialogHeader>
					{sessionExpired && (
						<Alert>
							<AlertDescription>
								Your session expired. Please log in again.
							</AlertDescription>
						</Alert>
					)}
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
											disabled={login.isPending}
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
											disabled={login.isPending}
										/>
										{isInvalid && <FieldError errors={[fieldState.error]} />}
									</Field>
								);
							}}
						/>
						<FieldSeparator>or</FieldSeparator>
						<Button size="lg" disabled>
							<KeyIcon />
							<span>Continue with Passkey</span>
						</Button>
						<div className="flex flex-1 items-center gap-2">
							<Button size="lg" className="flex-1" disabled>
								<GoogleLogoIcon />
								<span>Google</span>
							</Button>
							<Button size="lg" className="flex-1" disabled>
								<AppleLogoIcon />
								<span>Apple</span>
							</Button>
							<Button size="lg" className="flex-1" disabled>
								<GithubLogoIcon />
								<span>GitHub</span>
							</Button>
						</div>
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
							form="login-form"
							disabled={
								login.isPending ||
								!form.formState.isValid ||
								!form.formState.isDirty
							}
						>
							Log in
						</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
};
