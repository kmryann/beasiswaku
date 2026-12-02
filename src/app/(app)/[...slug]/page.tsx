import React from 'react';
import { SCHOLARSHIPS } from '@/data/scholarships';
import { WorkspaceRouter } from '@/components/WorkspaceRouter';

export function generateStaticParams() {
  const params: Array<{ slug: string[] }> = [
    { slug: ['dashboard'] },
    { slug: ['rekomendasi'] },
    { slug: ['katalog'] },
    { slug: ['profil'] },
  ];

  for (const s of SCHOLARSHIPS) {
    params.push({ slug: ['beasiswa', s.slug] });
    params.push({ slug: ['target', s.slug, 'checklist'] });
    params.push({ slug: ['target', s.slug, 'cv-review'] });
    params.push({ slug: ['target', s.slug, 'motivation-letter'] });
    params.push({ slug: ['target', s.slug, 'wawancara'] });
    params.push({ slug: ['target', s.slug, 'siap-daftar'] });
  }

  return params;
}

export default function WorkspaceCatchAllPage() {
  return <WorkspaceRouter />;
}
