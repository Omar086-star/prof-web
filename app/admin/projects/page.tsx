'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Database } from '@/types/supabase';            // ✅ صحّح المسار
import { v4 as uuidv4 } from 'uuid';                         // أو استخدم crypto.randomUUID()
import { createClient } from '@/lib/supabase/client';        // ✅ استخدم الكلاينت الموحّد

// نوع المشروع كما في الجدول
type Project = Database['public']['Tables']['portfolio_projects']['Row'];

type FormState = {
id?: string;
title_ar: string;
title_fr: string;
description_ar: string;
description_fr: string;
image_file?: File | null;
image_url?: string;
technologies: string;
github_url?: string | null;
live_url?: string | null;
category: 'web' | 'mobile' | 'fullstack' | 'design';
featured: boolean;
};

// ✅ خليه خارج الكومبوننت (وما ضروري export إذا رح تستخدمه بنفس الملف)
function LogoutBtn() {
const supabase = createClient();
return (
<button className="border px-3 py-1 rounded" onClick={() => supabase.auth.signOut()}>
خروج
</button>
);
}

export default function AdminProjectsPage() {
const supabase = createClient();                            // ✅ بدل createClientComponentClient
const router = useRouter();

const [loading, setLoading] = useState(true);
const [isAdmin, setIsAdmin] = useState(false);
const [projects, setProjects] = useState<Project[]>([]);
const emptyForm: FormState = {
title_ar: '',
title_fr: '',
description_ar: '',
description_fr: '',
technologies: '',
category: 'web',
featured: false,
};
const [form, setForm] = useState<FormState>(emptyForm);
const [isEditing, setIsEditing] = useState(false);

// تحميل الصلاحيات + المشاريع
useEffect(() => {
const run = async () => {
setLoading(true);

const { data: { user }, error: userErr } = await supabase.auth.getUser();
console.log('USER', user, userErr);
if (!user) {
setLoading(false);
router.push('/login');                                // ✅ ودّيه للّوجين
return;
}

// تحقّق admin
const { data: profile, error: profileErr } = await supabase
.from('profiles')
.select('id,email,is_admin')
.eq('id', user.id)
.single();

if (profileErr) console.error(profileErr);
console.log('PROFILE', profile, profileErr); // 🔎 إذا ظهر "permission denied" فالمشكلة RLS

setIsAdmin(!!profile?.is_admin);

// جلب المشاريع
const { data, error } = await supabase
.from('portfolio_projects')
.select('*')
.order('created_at', { ascending: false });

if (error) console.error(error);
setProjects(data || []);
setLoading(false);
};

run();
// eslint-disable-next-line react-hooks/exhaustive-deps
}, []);

const categories = useMemo(
() =>
[
{ key: 'web', label: 'Web' },
{ key: 'mobile', label: 'Mobile' },
{ key: 'fullstack', label: 'Full Stack' },
{ key: 'design', label: 'Design' },
] as const,
[]
);

const resetForm = () => {
setForm(emptyForm);
setIsEditing(false);
};

// رفع صورة وإرجاع public URL
const uploadImageIfNeeded = async (): Promise<string | undefined> => {
if (!form.image_file) return form.image_url;
const file = form.image_file;
const ext = file.name.split('.').pop();
const path = `${uuidv4()}.${ext}`;                        // أو: const path = `${crypto.randomUUID()}.${ext}`;
const { error } = await supabase.storage.from('projects').upload(path, file, {
upsert: false,
contentType: file.type || undefined,
});
if (error) throw error;
const { data } = supabase.storage.from('projects').getPublicUrl(path);
return data.publicUrl;
};

const handleSubmit = async (e: React.FormEvent) => {
e.preventDefault();
if (!isAdmin) return alert('غير مخوّل');

try {
setLoading(true);
const image_url = await uploadImageIfNeeded();
const technologies_arr = form.technologies.split(',').map((t) => t.trim()).filter(Boolean);

if (isEditing && form.id) {
const { error } = await supabase
.from('portfolio_projects')
.update({
title_ar: form.title_ar,
title_fr: form.title_fr,
description_ar: form.description_ar,
description_fr: form.description_fr,
image_url: image_url ?? null,
technologies: technologies_arr,
github_url: form.github_url || null,
live_url: form.live_url || null,
category: form.category,
featured: form.featured,
})
.eq('id', form.id);
if (error) throw error;
} else {
const { error } = await supabase.from('portfolio_projects').insert([
{
title_ar: form.title_ar,
title_fr: form.title_fr,
description_ar: form.description_ar,
description_fr: form.description_fr,
image_url: image_url || '',
technologies: technologies_arr,
github_url: form.github_url || null,
live_url: form.live_url || null,
category: form.category,
featured: form.featured,
},
]);
if (error) throw error;
}

const { data, error: fetchErr } = await supabase
.from('portfolio_projects')
.select('*')
.order('created_at', { ascending: false });
if (fetchErr) throw fetchErr;

setProjects(data || []);
resetForm();
alert('تم الحفظ بنجاح ✅');
} catch (err: any) {
console.error(err);
alert(err?.message || 'حدث خطأ غير متوقع');
} finally {
setLoading(false);
}
};

const handleEdit = (p: Project) => {
setForm({
id: p.id,
title_ar: p.title_ar,
title_fr: p.title_fr,
description_ar: p.description_ar,
description_fr: p.description_fr,
image_url: p.image_url || undefined,
image_file: undefined,
technologies: (p.technologies || []).join(', '),
github_url: p.github_url,
live_url: p.live_url,
category: (p.category as FormState['category']) || 'web',
featured: !!p.featured,
});
setIsEditing(true);
window.scrollTo({ top: 0, behavior: 'smooth' });
};

const handleDelete = async (id: string) => {
if (!isAdmin) return alert('غير مخوّل');
if (!confirm('أكيد بدك تحذف المشروع؟')) return;
try {
setLoading(true);
const { error } = await supabase.from('portfolio_projects').delete().eq('id', id);
if (error) throw error;
setProjects((prev) => prev.filter((p) => p.id !== id));
} catch (err: any) {
console.error(err);
alert(err?.message || 'ما قدرنا نحذف المشروع');
} finally {
setLoading(false);
}
};

if (loading && projects.length === 0) {
return <div className="p-6">جارِ التحميل…</div>;
}

if (!isAdmin) {
return (
<div className="p-6 max-w-3xl mx-auto">
<h1 className="text-2xl font-bold mb-2">لوحة تحكّم المشاريع</h1>
<p className="text-sm text-gray-600">يلزم تسجيل الدخول بحساب Admin لعرض وإدارة المشاريع.</p>
</div>
);
}

return ( <div className="p-6 max-w-5xl mx-auto space-y-8"> 
<header> 
    <h1 className="text-3xl font-bold">لوحة تحكّم المشاريع</h1> 
<p className="text-gray-600"> أضف/عدّل/احذف مشاريعك مع رفع صورة وتحديد التقنيات. </p> </header>

{/* النموذج */}

 <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-whitess p-4 rounded-2xl shadow" > 

<div className="col-span-1 md:col-span-2"> 
<h2 className="font-semibold text-lg mb-2"> {isEditing ? 'تعديل مشروع' : 'إضافة مشروع'} 
    
</h2>
 </div>

<label className="flex  flex-col gap-1"> <span className="text-sm dsdsss">العنوان (AR)</span>
<input required className="border rounded p-2 bg-whitessss" value={form.title_ar} onChange={(e) => 
    setForm((s) => ({ ...s, title_ar: e.target.value })) } /> </label> 

<label className="flex  flex-col gap-1"> 
<span className="text-sm dsdsss">العنوان (FR)</span> 
<input required className="border rounded p-2 bg-whitessss" value={form.title_fr} onChange={(e) => 
    setForm((s) => ({ ...s, title_fr: e.target.value })) } /> </label>

<label className="flex flex-col gap-1   md:col-span-2"> 
<span className="text-sm dsdsss">الوصف (AR)</span> 
<textarea required className="border rounded p-2 bg-whitessss" rows={3} value={form.description_ar} onChange={(e) => 
    setForm((s) => ({ ...s, description_ar: e.target.value })) } /> </label> 


<label className="flex flex-col gap-1 md:col-span-2"> 
<span className="text-sm dsdsss">الوصف (FR)</span> 
<textarea required className="border rounded p-2 bg-whitessss" rows={3} value={form.description_fr} onChange={(e) => 
    setForm((s) => ({ ...s, description_fr: e.target.value })) } /> </label> 
<div className="flex flex-col gap-1"> 
<span className="text-sm dsdsss">التقنيات (مفصولة بفواصل)</span> 

<input className="border rounded p-2 bg-whitessss" placeholder="React, Next.js, TailwindCSS" value={form.technologies} onChange={(e) => 
    setForm((s) => ({ ...s, technologies: e.target.value })) } /> </div> 


<div className="flex flex-col gap-1">
<span className="text-sm dsdsss">الفئة</span> 
<select className="border rounded p-2" value={form.category} onChange={(e) => 
    setForm((s) => ({ ...s, category: e.target.value as FormState['category'], })) } > {categories.map((c) => ( 
    <option key={c.key} value={c.key}> {c.label} </option> ))}
 </select> </div> 

<label className="flex items-center gap-2"> 
<input type="checkbox" checked={form.featured} onChange={(e) => setForm((s) => 
    ({ ...s, featured: e.target.checked })) } /> <span>مُميّز (Featured)</span> </label> 

<label className="flex flex-col gap-1"> 
<span className="text-sm dsdsss ">GitHub URL (اختياري)</span> 
<input className="border rounded p-2 bg-whitessss" value={form.github_url || ''} onChange={(e) => 
    setForm((s) => ({ ...s, github_url: e.target.value })) } /> </label> 

<label className="flex flex-col gap-1"> <span className="text-sm dsdsss">Live/Demo URL (اختياري)</span> 
<input className="border rounded p-2 bg-whitessss" value={form.live_url || ''} onChange={(e) => 
    setForm((s) => ({ ...s, live_url: e.target.value })) } /> </label> 

<div className="flex flex-col gap-1 md:col-span-2">

<span className="text-sm dsdsss">صورة المشروع</span> 

<input type="file" accept="image/*" onChange={(e) => 
    setForm((s) => ({ ...s, image_file: e.target.files?.[0] })) } /> 
    {!!form.image_url && ( <p className="text-xs text-gray-600"> 
    سيُستخدم الرابط الحالي إن لم ترفع صورة جديدة: {form.image_url} </p> )} 
    </div> 

<div className="md:col-span-2 flex gap-2"> <button type="submit" className="bg-black text-white rounded px-4 py-2"> 
    {isEditing ? 'حفظ التعديل' : 'إضافة المشروع'} </button> 
    <button type="button" className="border rounded px-4 py-2 dsdsss" onClick={resetForm}> تفريغ </button> 
    </div>
     </form> {/* جدول بسيط للمشاريع */} 
<div className="overflow-x-auto bg-whitess rounded-2xl shadow"> 
    <table className="min-w-full text-sm"> 
    
    <thead className="bg-gray-500 text-left"> 
        <tr> 
            <th className="p-3 dsdsss">العنوان (AR)</th>
     <th className="p-3 dsdsss">الفئة</th> 
     <th className="p-3 dsdsss">Featured</th>
      <th className="p-3 dsdsss">تاريخ</th> 
    <th className="p-3 dsdsss">إجراءات</th> </tr> </thead> 
<tbody> 
    {projects.map((p) => ( 
        <tr key={p.id} className="border-t"> 
        <td className="p-3 dsdsss ">{p.title_ar}</td> 
        <td className="p-3 dsdsss ">{p.category}</td> 
        <td className="p-3 dsdsss ">{p.featured ? 'نعم' : 'لا'}</td> 

        <td className="p-3 dsdsss "> {p.created_at ? new Date(p.created_at).toLocaleDateString() : '-'} </td> 
        <td className="p-3 dsdsss  flex gap-2">

<button className="px-3  dsdsss py-1 border rounded" onClick={() => handleEdit(p)}> تعديل </button>

<button className="px-3  dsdsss py-1 border rounded text-red-600" onClick={() => handleDelete(p.id)} > حذف </button> 

</td> 

</tr> ))} 

{projects.length === 0 && ( <tr> <td className="p-3 dsdsss" colSpan={5}> لا يوجد مشاريع حتى الآن. </td> </tr> )}
 </tbody> 
</table> 
</div> 
</div> );
}
