import { TopBarShell } from "@/shell/top-bar-shell"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <TopBarShell>{children}</TopBarShell>
}
