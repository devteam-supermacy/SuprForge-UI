import { WorkspaceShell } from "@/shell/workspace-shell"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <WorkspaceShell>{children}</WorkspaceShell>
}
