import { cn } from "@workspace/ui/lib/utils";

interface FloatingSectionProps {
  label: string;
  children: React.ReactNode;
  className?: string;
}

export const FloatingSection = ({ label, children, className }: FloatingSectionProps) => {
  return (
    <div className={cn("relative", className)}>
      <div className="absolute -top-3 left-6 bg-white px-2 z-10 text-lg font-medium">
        {label}
      </div>
      <div className="border rounded-2xl pt-12 pb-4 px-4 bg-white">
        {children}
      </div>
    </div>
  );
};
