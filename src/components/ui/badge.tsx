import * as React from "react"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'outline' | 'secondary';
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const baseStyles = "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2";
  
  const variants = {
    default: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
    outline: "text-foreground border-border",
    secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
  };

  const combinedClassName = `${baseStyles} ${variants[variant]} ${className || ""}`;

  return <div className={combinedClassName} {...props} />;
}