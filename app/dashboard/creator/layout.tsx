import { CreatorSidebar } from "@/Components/dashboard/creator/Sidebar";
import {
  SidebarProvider,
  SidebarTrigger,
} from "@/Components/ui/sidebar";

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <CreatorSidebar />

      <main
        className="min-h-screen w-full bg-center bg-cover bg-no-repeat"
        style={{
          backgroundImage: "url('/images/creatorBG.svg')",
        }}
      >
       <div className="fixed left-2 top-25 z-50 ">
      <SidebarTrigger />
    </div>

        {children}
      </main>
    </SidebarProvider>
  );
}