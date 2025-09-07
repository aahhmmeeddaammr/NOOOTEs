"use client";
import AddNoteModal from "@/components/home/AddNoteModal";
import { Button } from "@/components/ui/button";
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader } from "@/components/ui/sidebar";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function AppSidebar() {
  const path = usePathname();
  return (
    <Sidebar className="flex flex-col">
      <SidebarHeader>
        <h1 className="text-blue-500 text-3xl font-semibold">Notes App</h1>
      </SidebarHeader>
      <SidebarContent className="pt-12 px-1">
        <AddNoteModal />
        <div className={` p-2  rounded-md ${path == "/" ? "bg-blue-400 text-white" : ""}`}>
          <Link href={"/"}>All Notes</Link>
        </div>
      </SidebarContent>
      <SidebarFooter>
        <Button variant={"outline"}>Logout</Button>
      </SidebarFooter>
    </Sidebar>
  );
}
