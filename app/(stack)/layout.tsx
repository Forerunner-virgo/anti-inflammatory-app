import { MobileShell } from "@/components/layout/MobileShell";

export default function StackLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <MobileShell noPadding>
      <div className="min-h-full">{children}</div>
    </MobileShell>
  );
}
