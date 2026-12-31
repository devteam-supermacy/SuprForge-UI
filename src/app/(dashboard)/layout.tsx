import { currentDesign } from "@/designs/current"
import { WorkspaceShell as Shell1 } from "@/designs/home1/shell/workspace-shell"
import { TopBarShell as Shell2 } from "@/designs/home2/shell/top-bar-shell"
import { AskProvider } from "@/designs/home3/components/ask-dialog"
import { WorkspaceShell as Shell3 } from "@/designs/home3/shell/workspace-shell"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const design = await currentDesign()
  if (design === "home1") return <Shell1>{children}</Shell1>
  if (design === "home2") return <Shell2>{children}</Shell2>
  return (
    <AskProvider>
      <Shell3>{children}</Shell3>
    </AskProvider>
  )
}
