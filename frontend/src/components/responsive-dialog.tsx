import { useState } from "react";
import { useIsMobile } from "@/hooks";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
	Sheet,
	SheetClose,
	SheetContent,
	SheetDescription,
	SheetFooter,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "./ui";

interface Props
	extends Pick<
		React.ComponentProps<typeof Dialog>,
		"open" | "onOpenChange" | "defaultOpen"
	> {
	size?: React.ComponentProps<typeof DialogContent>["size"];
	title: string;
	description?: string;
	trigger?: React.ReactElement;
	children: React.ReactNode;
	footer?: React.ReactNode;
}

export const ResponsiveDialog = ({
	size = "xl",
	title,
	description,
	trigger,
	children,
	footer,
}: Props) => {
	const isMobile = useIsMobile();
	const [open, setOpen] = useState<boolean>(false);

	const body = (
		<div className="max-h-[70dvh] overflow-y-auto px-4 py-2">{children}</div>
	);

	return isMobile ? (
		<Sheet open={open} onOpenChange={setOpen}>
			<SheetTrigger render={trigger} />
			<SheetContent side="bottom">
				<SheetHeader>
					<SheetTitle>{title}</SheetTitle>
					{description && <SheetDescription>{description}</SheetDescription>}
				</SheetHeader>
				{body}
				<SheetFooter>
					<SheetClose />
					{footer}
				</SheetFooter>
			</SheetContent>
		</Sheet>
	) : (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogTrigger render={trigger} />
			<DialogContent size={size}>
				<DialogHeader>
					<DialogTitle>{title}</DialogTitle>
					{description && <DialogDescription>{description}</DialogDescription>}
				</DialogHeader>
				{body}
				<DialogFooter>
					<DialogClose />
					{footer}
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
};
