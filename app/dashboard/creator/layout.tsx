import { CreatorSidebar } from "@/Components/dashboard/creator/Sidebar"
import { SidebarProvider, SidebarTrigger } from "@/Components/ui/sidebar"



export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    
    <SidebarProvider>
      <CreatorSidebar />
      <main >
        <SidebarTrigger />
        {children}
      </main>
    </SidebarProvider>
  )
}