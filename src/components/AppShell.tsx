'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Compass,
  FileText,
  LayoutGrid,
  Lock,
  LogOut,
  Menu,
  Mic,
  Send,
  Sparkles,
  Target,
  UserCog,
  X,
} from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { AiMentorDrawer } from '@/components/AiMentorDrawer';
import { TargetQuotaModal } from '@/components/TargetQuotaModal';
import { isWorkspaceRoute } from '@/components/WorkspaceRouter';
import { useBeasiswaku } from '@/context/BeasiswakuContext';
import { getScholarshipById, getScholarshipBySlug } from '@/data/scholarships';

interface AppShellProps {
  children: React.ReactNode;
  pageTitle?: string;
}

function resolvePageTitle(pathname: string): string {
  if (pathname === '/dashboard') return 'Dashboard';
  if (pathname === '/rekomendasi') return 'Rekomendasi Beasiswa';
  if (pathname === '/katalog') return 'Katalog Beasiswa';
  if (pathname === '/profil') return 'Profil & Data';

  const detailMatch = pathname.match(/^\/beasiswa\/([^/]+)/);
  if (detailMatch) {
    const s = getScholarshipBySlug(detailMatch[1]);
    return s ? s.name : 'Detail Beasiswa';
  }

  const targetMatch = pathname.match(/^\/target\/([^/]+)\/([^/]+)/);
  if (targetMatch) {
    const s = getScholarshipBySlug(targetMatch[1]);
    const section = targetMatch[2];
    const sectionLabels: Record<string, string> = {
      checklist: 'Checklist & Timeline',
      'cv-review': 'CV ATS Review',
      'motivation-letter': 'Motivation Letter',
      wawancara: 'Simulasi Wawancara',
      'siap-daftar': 'Siap Daftar',
    };
    const label = sectionLabels[section] || 'Workspace Target';
    return s ? `${label} · ${s.name}` : label;
  }

  return 'Beasiswaku';
}

export function AppShell({ children, pageTitle }: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    session,
    profile,
    targetIds,
    getTargetProgress,
    mentorOpen,
    setMentorOpen,
    lastOriginPath,
    showToast,
    logout,
  } = useBeasiswaku();

  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [targetExpanded, setTargetExpanded] = useState(true);
  const [pendingHref, setPendingHref] = useState<string | null>(null);

  // Hapus status pending tepat saat pathname berubah
  useEffect(() => {
    setPendingHref(null);
  }, [pathname]);

  const effectivePath = pendingHref || pathname;

  const resolvedTitle = useMemo(
    () => pageTitle || resolvePageTitle(pathname),
    [pageTitle, pathname]
  );

  const mainNav = [
    { href: '/dashboard', label: 'Dashboard', Icon: LayoutGrid },
    { href: '/rekomendasi', label: 'Rekomendasi', Icon: Award },
    { href: '/katalog', label: 'Katalog Beasiswa', Icon: Compass },
    { href: '/profil', label: 'Profil & Data', Icon: UserCog },
  ];

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const initials = (profile.fullName || 'MS')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');

  const renderSidebarContent = () => (
    <div className="h-full flex flex-col bg-white">
      {/* Header Brand */}
      <div className="px-5 h-[72px] border-b border-[#E9F3F4] flex items-center justify-between shrink-0">
        <Link href="/dashboard" onClick={() => setMobileNavOpen(false)}>
          <BrandLogo variant="dark" size="md" />
        </Link>
        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          aria-label="Tutup menu"
          className="lg:hidden w-8 h-8 rounded-[8px] border border-[#D5E5E8] flex items-center justify-center text-[#516166]"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Menu Navigasi Utama + Grup Target Saya (adaptasi sidebar-targetsaya.png) */}
      <div className="flex-1 overflow-y-auto px-4 py-5 space-y-6">
        <nav aria-label="Menu aplikasi" className="space-y-1">
          {mainNav.map(({ href, label, Icon }) => {
            const active =
              effectivePath === href ||
              (effectivePath.startsWith('/beasiswa/') &&
                (lastOriginPath === href ||
                  (!['/dashboard', '/rekomendasi', '/katalog', '/profil'].includes(lastOriginPath) &&
                    href === '/katalog')));
            return (
              <Link
                key={href}
                href={href}
                prefetch={true}
                onClick={() => {
                  if (pathname !== href) setPendingHref(href);
                  setMobileNavOpen(false);
                }}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-[10px] text-[14.5px] transition-colors ${
                  active
                    ? 'bg-[#2A8E9E] text-white font-semibold'
                    : 'text-[#1D1E20] font-medium hover:bg-[#E9F3F4]'
                }`}
              >
                <Icon className="w-[18px] h-[18px] shrink-0" strokeWidth={1.85} />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Seksi Target Saya (Accordion Grup per Beasiswa — TANPA pill/badge kotak!) */}
        <div className="pt-4 border-t border-[#E9F3F4]">
          <button
            type="button"
            onClick={() => setTargetExpanded((prev) => !prev)}
            className="w-full flex items-center justify-between px-3 py-2 rounded-[10px] hover:bg-[#F3F9FA] transition-colors"
          >
            <span className="inline-flex items-center gap-3 text-[14.5px] font-semibold text-[#1D1E20]">
              <Target className="w-[18px] h-[18px] text-[#2A8E9E] shrink-0" strokeWidth={1.85} />
              <span>Target Saya</span>
            </span>
            <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#516166] tabular-nums">
              <span>{targetIds.length}/2</span>
              {targetExpanded ? (
                <ChevronDown className="w-4 h-4" strokeWidth={2} />
              ) : (
                <ChevronRight className="w-4 h-4" strokeWidth={2} />
              )}
            </span>
          </button>

          {targetExpanded ? (
            <div className="mt-2.5 space-y-3">
              {targetIds.length === 0 ? (
                <div className="rounded-[14px] border border-[#D5E5E8] bg-[#F3F9FA] p-3.5 text-[12.5px] text-[#516166] space-y-2">
                  <p>Belum ada beasiswa target aktif.</p>
                  <Link
                    href="/rekomendasi"
                    onClick={() => setMobileNavOpen(false)}
                    className="inline-block font-semibold text-[#2A8E9E] hover:underline"
                  >
                    Pilih dari Rekomendasi
                  </Link>
                </div>
              ) : (
                targetIds.map((id) => {
                  const s = getScholarshipById(id);
                  if (!s) return null;
                  const prog = getTargetProgress(id);
                  const interviewUnlocked = prog.checklistDone && prog.cvDone && prog.motletDone;
                  const subItems = [
                    { href: `/target/${s.slug}/checklist`, label: 'Checklist & Timeline', Icon: ClipboardCheck, locked: false },
                    { href: `/target/${s.slug}/cv-review`, label: 'CV ATS Review', Icon: FileText, locked: false },
                    { href: `/target/${s.slug}/motivation-letter`, label: 'Motivation Letter', Icon: BookOpen, locked: false },
                    { href: `/target/${s.slug}/wawancara`, label: 'Simulasi Wawancara', Icon: Mic, locked: !interviewUnlocked },
                  ];

                  return (
                    <div
                      key={id}
                      className="rounded-[14px] border border-[#D5E5E8] bg-[#F3F9FA] p-3.5 space-y-2.5"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/target/${s.slug}/checklist`}
                            onClick={() => setMobileNavOpen(false)}
                            className="text-[13.5px] font-bold text-[#1D1E20] leading-snug hover:text-[#2A8E9E]"
                          >
                            {s.name}
                          </Link>
                          <span
                            className={`text-[12.5px] font-bold tabular-nums shrink-0 ${
                              prog.isReadyToApply ? 'text-[#15803D]' : 'text-[#2A8E9E]'
                            }`}
                          >
                            {prog.totalPercent}%
                          </span>
                        </div>
                        {/* Progress bar lurus tipis 2px */}
                        <div className="w-full h-[3px] bg-[#D5E5E8] rounded-[2px] overflow-hidden">
                          <div
                            className={`h-full transition-all duration-300 ${
                              prog.isReadyToApply ? 'bg-[#15803D]' : 'bg-[#2A8E9E]'
                            }`}
                            style={{ width: `${prog.totalPercent}%` }}
                          />
                        </div>
                      </div>

                      <div className="space-y-0.5">
                        {subItems.map(({ href, label, Icon, locked }) => {
                          if (locked) {
                            return (
                              <button
                                key={href}
                                type="button"
                                onClick={() =>
                                  showToast(
                                    'Selesaikan Checklist, CV ATS (≥ 80%), dan Motivation Letter (≥ 80%) dulu untuk membuka Wawancara.',
                                    'info'
                                  )
                                }
                                title="Selesaikan Checklist, CV ATS, dan Motivation Letter dulu"
                                className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-[8px] text-[12.5px] text-[#708186] hover:bg-white/60 hover:text-[#516166] transition-colors text-left"
                              >
                                <Lock className="w-3.5 h-3.5 shrink-0" strokeWidth={1.85} />
                                <span className="truncate">{label}</span>
                              </button>
                            );
                          }

                          const subActive = effectivePath === href;
                          return (
                            <Link
                              key={href}
                              href={href}
                              prefetch={true}
                              onClick={() => {
                                if (pathname !== href) setPendingHref(href);
                                setMobileNavOpen(false);
                              }}
                              className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-[8px] text-[13px] transition-colors ${
                                subActive
                                  ? 'bg-white text-[#2A8E9E] font-bold border-l-2 border-[#2A8E9E]'
                                  : 'text-[#516166] font-medium hover:text-[#1D1E20] hover:bg-white/70'
                              }`}
                            >
                              <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.85} />
                              <span className="truncate">{label}</span>
                            </Link>
                          );
                        })}

                        {prog.isReadyToApply ? (
                          <Link
                            href={`/target/${s.slug}/siap-daftar`}
                            prefetch={true}
                            onClick={() => {
                              const dest = `/target/${s.slug}/siap-daftar`;
                              if (pathname !== dest) setPendingHref(dest);
                              setMobileNavOpen(false);
                            }}
                            className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-[8px] text-[13px] transition-colors ${
                              effectivePath === `/target/${s.slug}/siap-daftar`
                                ? 'bg-white text-[#15803D] font-bold border-l-2 border-[#15803D]'
                                : 'text-[#15803D] font-semibold hover:bg-white/80'
                            }`}
                          >
                            {prog.isSubmitted ? (
                              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} />
                            ) : (
                              <Send className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />
                            )}
                            <span className="truncate">
                              {prog.isSubmitted ? 'Sudah Mendaftar' : 'Siap Daftar'}
                            </span>
                          </Link>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              showToast(
                                'Selesaikan 4 tahap persiapan sampai 100% dulu untuk membuka Siap Daftar.',
                                'info'
                              )
                            }
                            title="Selesaikan 4 tahap persiapan dulu"
                            className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-[8px] text-[12.5px] text-[#708186] hover:bg-white/60 hover:text-[#516166] transition-colors text-left"
                          >
                            <Lock className="w-3.5 h-3.5 shrink-0" strokeWidth={1.85} />
                            <span className="truncate">Siap Daftar</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          ) : null}
        </div>
      </div>

      {/* Footer Sidebar: Profil Pengguna tepat di atas tombol Logout */}
      <div className="p-4 border-t border-[#E9F3F4] space-y-3 shrink-0">
        <Link
          href="/profil"
          prefetch={true}
          onClick={() => setMobileNavOpen(false)}
          className="group flex items-center gap-3 p-2 rounded-[12px] hover:bg-[#F3F9FA] transition-colors"
        >
          <span className="w-9 h-9 rounded-full bg-[#180D39] text-white text-[12px] font-bold flex items-center justify-center shrink-0 ring-2 ring-[#2A8E9E]/30">
            {initials || 'MS'}
          </span>
          <div className="min-w-0 flex-1 text-left">
            <p className="text-[13.5px] font-bold text-[#180D39] leading-tight truncate group-hover:text-[#2A8E9E] transition-colors">
              {profile.fullName || 'Mahasiswa S1'}
            </p>
            <p className="text-[11.5px] text-[#516166] leading-tight truncate mt-0.5">
              {session.email || 'Mahasiswa Aktif S1'}
            </p>
          </div>
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          className="w-full h-10 px-3.5 rounded-[10px] border border-[#D5E5E8] bg-white text-[13.5px] font-semibold text-[#516166] hover:border-[#B91C1C] hover:text-[#B91C1C] hover:bg-[#FEF2F2] transition-colors flex items-center justify-center gap-2"
        >
          <LogOut className="w-4 h-4" strokeWidth={1.85} />
          <span>Keluar</span>
        </button>
      </div>
    </div>
  );

  const handleInstantWorkspaceClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }
    const anchor = (e.target as HTMLElement | null)?.closest('a');
    if (!anchor) return;
    if (anchor.target === '_blank' || anchor.hasAttribute('download')) return;

    const rawHref = anchor.getAttribute('href');
    if (!rawHref || !rawHref.startsWith('/')) return;
    if (!isWorkspaceRoute(rawHref)) return;

    e.preventDefault();
    if (rawHref !== pathname) {
      window.history.pushState(null, '', rawHref);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
    setMobileNavOpen(false);
  };

  return (
    <div
      onClickCapture={handleInstantWorkspaceClick}
      className="min-h-screen w-full flex bg-[#E9F3F4] text-[#1D1E20]"
    >
      {/* Desktop Fixed/Sticky Sidebar (#FFFFFF, 272px) */}
      <aside className="hidden lg:block w-[272px] shrink-0 sticky top-0 h-screen border-r border-[#D5E5E8]">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileNavOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#180D39]/40"
            onClick={() => setMobileNavOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[285px] max-w-[85vw] h-[100dvh] border-r border-[#D5E5E8]">
            {renderSidebarContent()}
          </aside>
        </div>
      ) : null}

      {/* Main Content Area (w-full container-fluid dengan breathing room proporsional) */}
      <div className="flex-1 min-w-0 w-full flex flex-col">
        {/* Top Utility Bar: Bersih dengan Judul Halaman & Tombol AI Mentor Aksen Jelas */}
        <header className="sticky top-0 z-30 h-14 sm:h-[68px] bg-white border-b border-[#D5E5E8] px-4 sm:px-8 lg:px-10 flex items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Buka navigasi"
              className="lg:hidden w-9 h-9 rounded-[10px] border border-[#D5E5E8] flex items-center justify-center text-[#1D1E20] shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="text-[14px] sm:text-[15px] font-bold text-[#180D39] truncate">
              {resolvedTitle}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {/* Tombol AI Mentor Jelas & Kontras (Warna Aksen #180D39) */}
            <button
              type="button"
              onClick={() => setMentorOpen(!mentorOpen)}
              className={`inline-flex items-center gap-2 h-9 sm:h-10 px-3 sm:px-4 rounded-[10px] text-[12.5px] sm:text-[13.5px] font-bold transition-all ${
                mentorOpen
                  ? 'bg-[#180D39] text-white ring-2 ring-[#2A8E9E] ring-offset-1'
                  : 'bg-[#180D39] text-white hover:bg-[#29175E]'
              }`}
            >
              <Sparkles className="w-4 h-4 text-[#5EEAD4]" strokeWidth={2.2} />
              <span className="sm:hidden">AI Mentor</span>
              <span className="hidden sm:inline">Tanya AI Mentor</span>
            </button>
          </div>
        </header>

        {/* Fluid Canvas Content — scroll normal agar konten tidak terpotong di layar pendek */}
        <main className="flex-1 w-full px-4 py-4 sm:px-8 sm:py-6 lg:px-10 lg:py-8">
          {children}
        </main>
      </div>

      {/* Contextual Collapsible Right Drawer AI Mentor */}
      <AiMentorDrawer />

      {/* Target 3/3 Quota Replacement Modal */}
      <TargetQuotaModal />
    </div>
  );
}
