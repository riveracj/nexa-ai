import { StepProgress } from "@/components/step-progress";

export default function CreateLayout({ children }: LayoutProps<"/create">) {
  return (
    <div>
      <StepProgress />
      {children}
    </div>
  );
}
