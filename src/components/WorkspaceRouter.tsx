'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import DashboardView from '@/views/DashboardView';
import RekomendasiView from '@/views/RekomendasiView';
import KatalogView from '@/views/KatalogView';
import ProfilView from '@/views/ProfilView';
import BeasiswaDetailView from '@/views/BeasiswaDetailView';
import TargetChecklistView from '@/views/TargetChecklistView';
import TargetCvReviewView from '@/views/TargetCvReviewView';
import TargetMotletView from '@/views/TargetMotletView';
import TargetWawancaraView from '@/views/TargetWawancaraView';
import TargetSiapDaftarView from '@/views/TargetSiapDaftarView';

export function navigateWorkspace(href: string) {
  if (typeof window === 'undefined') return;
  if (window.location.pathname !== href) {
    window.history.pushState(null, '', href);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }
}

export function isWorkspaceRoute(href: string): boolean {
  return (
    href === '/dashboard' ||
    href === '/rekomendasi' ||
    href === '/katalog' ||
    href === '/profil' ||
    href.startsWith('/beasiswa/') ||
    href.startsWith('/target/')
  );
}

export function WorkspaceRouter() {
  const pathname = usePathname();

  if (pathname === '/dashboard') {
    return <DashboardView />;
  }
  if (pathname === '/rekomendasi') {
    return <RekomendasiView />;
  }
  if (pathname === '/katalog') {
    return <KatalogView />;
  }
  if (pathname === '/profil') {
    return <ProfilView />;
  }

  const detailMatch = pathname.match(/^\/beasiswa\/([^/]+)\/?$/);
  if (detailMatch) {
    return <BeasiswaDetailView slug={detailMatch[1]} />;
  }

  const targetMatch = pathname.match(/^\/target\/([^/]+)\/([^/]+)\/?$/);
  if (targetMatch) {
    const [, slug, tab] = targetMatch;
    if (tab === 'checklist') return <TargetChecklistView slug={slug} />;
    if (tab === 'cv-review') return <TargetCvReviewView slug={slug} />;
    if (tab === 'motivation-letter') return <TargetMotletView slug={slug} />;
    if (tab === 'wawancara') return <TargetWawancaraView slug={slug} />;
    if (tab === 'siap-daftar') return <TargetSiapDaftarView slug={slug} />;
  }

  return (
    <div className="bg-white border border-[#C8DCE0] rounded-[20px] p-8 space-y-3">
      <h1 className="text-[20px] font-bold text-[#180D39]">Halaman tidak ditemukan</h1>
      <p className="text-[14px] text-[#516166]">
        Tautan yang kamu buka tidak tersedia di ruang kerja Beasiswaku.
      </p>
      <Link
        href="/dashboard"
        className="inline-flex items-center h-10 px-4 rounded-[10px] bg-[#2A8E9E] text-white text-[13.5px] font-semibold"
      >
        Kembali ke Dashboard
      </Link>
    </div>
  );
}
