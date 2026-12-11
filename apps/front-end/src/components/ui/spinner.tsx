import { Loader2Icon } from "lucide-react";
import { cn } from "@/lib/utils";

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
	return (
		<Loader2Icon
			data-slot="spinner"
			role="status"
			aria-label="Loading"
			className={cn(
				"shadcn-scope size-4 animate-spin bg-transparent text-inherit",
				className,
			)}
			{...props}
		/>
	);
}

export { Spinner };
