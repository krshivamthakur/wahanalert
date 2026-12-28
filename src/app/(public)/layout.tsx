import { Suspense, type ReactNode } from "react";
import { EmergencyDisclaimerBanner } from "@/components/layout/EmergencyDisclaimerBanner";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col pb-16 md:pb-0">
      <EmergencyDisclaimerBanner />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <Suspense fallback={null}>
        <MobileBottomNav />
      </Suspense>
    </div>
  );
}
