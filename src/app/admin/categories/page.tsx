import { Card } from "@/components/ui/Card";
import { INITIAL_CATEGORIES } from "@/lib/constants/categories";

export default function AdminCategoriesPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Alert Categories</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {INITIAL_CATEGORIES.map((cat) => (
          <Card key={cat.id} className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900">{cat.name}</span>
              <span className="rounded bg-slate-100 px-2 py-0.5 text-xs uppercase text-slate-600">
                {cat.default_report_type}
              </span>
            </div>
            <p className="text-xs text-slate-600">{cat.description}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
