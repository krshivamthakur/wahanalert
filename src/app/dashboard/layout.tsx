import { Suspense, type ReactNode } from "react";
import { BackendHeader } from "@/components/layout/BackendHeader";
import { DashboardSidebar } from "@/components/layout/DashboardSidebar";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-100 pb-16 md:pb-0">
      <BackendHeader />
      <div className="flex flex-1 flex-col md:flex-row">
        <Suspense fallback={null}>
          <DashboardSidebar />
        </Suspense>
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
      <Suspense fallback={null}>
        <MobileBottomNav />
      </Suspense>
    </div>
  );
}
