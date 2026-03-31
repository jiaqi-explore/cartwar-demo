import type { PropsWithChildren } from "react";

export type CardProps = PropsWithChildren<
  {
    className?: string;
  } & Pick<React.HTMLAttributes<HTMLDivElement>, "style">
>;

export function Card({ children, className, style }: CardProps) {
  const classes = ["card", className].filter(Boolean).join(" ");

  return (
    <div className={classes} style={style}>
      {children}
    </div>
  );
}

