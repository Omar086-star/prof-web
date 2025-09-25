import { createServerSupabaseClient } from '@/lib/supabase/server';

export default async function ProjectsPage() {
  const supabase = createServerSupabaseClient();
  const { data: projects, error } = await supabase
    .from('portfolio_projects')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) return <div>صار خطأ بتحميل المشاريع</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">المشاريع</h1>
      <ul className="mt-4 space-y-2">
        {projects?.map(p => (
          <li key={p.id} className="border rounded p-3">
            <div className="font-semibold">{p.title_ar}</div>
            <div className="text-sm text-gray-600">{p.category}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
