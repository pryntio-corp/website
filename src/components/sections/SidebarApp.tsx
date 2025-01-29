import { Sidebar } from "@/components/ui/sidebar";
import { ComponentProps } from "react";

export default function AppSidebar({ ...props }: ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props}>

    </Sidebar>
  )
}