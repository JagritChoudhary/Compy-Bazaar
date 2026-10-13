import { SidebarProvider, SidebarTrigger } from "../../../Components/ui/sidebar"

import { BuyerSidebar } from "@/Components/dashboard/buyer/Sidebar"

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    
    <SidebarProvider>
      <BuyerSidebar />
      <main >
        <SidebarTrigger />
        {children}
      </main>
    </SidebarProvider>
  )
}