import fs from 'node:fs/promises';
import path from 'node:path';
import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/adminAuth';

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if ('errorResponse' in auth) return auth.errorResponse;

  try {
    const formData = await request.formData();
    const file = formData.get('file');
    const kind = String(formData.get('kind') ?? 'asset');

    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'No file provided.' }, { status: 400 });
    }

    const maxBytes = 5 * 1024 * 1024;
    if (file.size > maxBytes) {
      return NextResponse.json({ error: 'File must be under 5 MB.' }, { status: 400 });
    }

    const ext = file.name.split('.').pop()?.toLowerCase() || 'bin';
    const bytes = await file.arrayBuffer();

    if (auth.mode === 'local') {
      const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
      await fs.mkdir(uploadsDir, { recursive: true });
      const filename =
        kind === 'cv'
          ? `ibrahim-tanvir-cv.${ext}`
          : kind === 'avatar'
            ? `avatar-${Date.now()}.${ext}`
            : `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
      await fs.writeFile(path.join(uploadsDir, filename), Buffer.from(bytes));
      return NextResponse.json({ ok: true, url: `/uploads/${filename}` });
    }

    const storagePath =
      kind === 'cv'
        ? `cv/ibrahim-tanvir-cv.${ext}`
        : kind === 'avatar'
          ? `avatar/profile-${Date.now()}.${ext}`
          : `uploads/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;

    const { error } = await auth.supabase.storage
      .from('portfolio-assets')
      .upload(storagePath, bytes, {
        contentType: file.type || 'application/octet-stream',
        upsert: true,
      });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    const { data: publicUrlData } = auth.supabase.storage
      .from('portfolio-assets')
      .getPublicUrl(storagePath);

    return NextResponse.json({ ok: true, url: publicUrlData.publicUrl });
  } catch {
    return NextResponse.json({ error: 'Upload failed.' }, { status: 400 });
  }
}
