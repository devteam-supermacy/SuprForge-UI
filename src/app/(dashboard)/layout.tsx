import { AskProvider } from "@/components/ask-dialog"
import { WorkspaceShell } from "@/shell/workspace-shell"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AskProvider>
      <WorkspaceShell>{children}</WorkspaceShell>
    </AskProvider>
  )
}
