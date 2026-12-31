import Link from "next/link";
import { EMERGENCY_NUMBERS } from "@/lib/constants/emergency";

export function Footer() {
  return (
    <footer className="mt-auto border-t-4 border-orange-500 bg-zinc-950 text-zinc-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <h3 className="text-base font-bold text-white">WahanAlert</h3>
          <p className="mt-2 text-sm text-slate-400">
            Community-powered road safety and civic incident reporting platform.
            Initial pilot in Patna, Bihar.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
            Platform
          </h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/map" className="hover:text-white">
                Live Alert Map
              </Link>
            </li>
            <li>
              <Link href="/alerts" className="hover:text-white">
                Public Alerts
              </Link>
            </li>
            <li>
              <Link href="/report-alert" className="hover:text-white">
                Report an Incident
              </Link>
            </li>
            <li>
              <Link href="/admin/dashboard" className="hover:text-white">
                Moderation & Admin
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
            Resources
          </h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/about" className="hover:text-white">
                About WahanAlert
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                Contact & Help
              </Link>
            </li>
            <li>
              <Link href="/dashboard" className="hover:text-white">
                User Dashboard
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
            Official Helplines (India)
          </h4>
          <ul className="mt-3 space-y-1.5 text-sm">
            {EMERGENCY_NUMBERS.map((item) => (
              <li key={item.number} className="flex justify-between gap-2">
                <span className="text-slate-400">{item.label}</span>
                <a
                  href={`tel:${item.number}`}
                  className="font-semibold text-orange-400 hover:underline"
                >
                  {item.number}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800 px-4 py-4 text-center text-xs text-slate-500">
        © 2026 WahanAlert — Report. Alert. Stay Safe. Not a substitute for official emergency dispatch.
      </div>
    </footer>
  );
}
