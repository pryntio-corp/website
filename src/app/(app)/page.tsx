import { usePathname } from 'next/navigation';
import { ReactNode } from "react";

export default function AppPage({children}: Readonly<{children:ReactNode}>) {
  const router = usePathname()

  return (
    <div className="flex flex-col w-full h-screen">
      Dashboard
    </div>
  )
}