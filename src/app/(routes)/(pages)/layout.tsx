import { AppSidebar } from "@/components/Layout/navigations/AppSidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="w-full">
        <div className="bg-blue-500 w-full text-white ">
          <div className="flex justify-between p-4">
            <SidebarTrigger size="lg" />
            <div className="">All Notes {0}</div>
          </div>
        </div>
        {children}
      </main>
    </SidebarProvider>
  );
}
