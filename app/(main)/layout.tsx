import { MobileShell } from "@/components/layout/MobileShell";
import { TabBar } from "@/components/layout/TabBar";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <MobileShell footer={<TabBar />}>
      <div className="flex min-h-full flex-col pb-2 pt-2">{children}</div>
    </MobileShell>
  );
}
