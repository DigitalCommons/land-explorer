import type React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
	buttonClass?: string;
	buttonAction?: React.MouseEventHandler<HTMLButtonElement>;
};

const Button = ({
	buttonClass,
	type,
	children,
	buttonAction,
	...buttonProps
}: Props) => {
	return (
		<button
			{...buttonProps}
			className={buttonClass}
			type={type}
			onClick={buttonAction}
		>
			{children}
		</button>
	);
};

export default Button;
