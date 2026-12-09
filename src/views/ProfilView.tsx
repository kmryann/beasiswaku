'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Save, Wand2 } from 'lucide-react';
import { AutoFillButton } from '@/components/AutoFillButton';
import { useBeasiswaku } from '@/context/BeasiswakuContext';
import { SAMPLE_PERSONAS } from '@/data/personas';
import {
  EnglishTestType,
  FacultyCluster,
  FinancialNeedLevel,
  ScopePreference,
  StudentProfile,
} from '@/types/beasiswaku';

export default function ProfilPage() {
  const { profile, updateProfile, showToast, hydrated } = useBeasiswaku();
  const [draft, setDraft] = useState<StudentProfile>(profile);
  const [orgRole, setOrgRole] = useState('');
  const [orgName, setOrgName] = useState('');
  const [orgLeadership, setOrgLeadership] = useState(false);
  const [achTitle, setAchTitle] = useState('');
  const [achLevel, setAchLevel] = useState<'Kampus' | 'Nasional' | 'Internasional'>('Nasional');

  useEffect(() => {
    if (!hydrated) return;
    setDraft(profile);
    setOrgRole(profile.organizations[0]?.role || '');
    setOrgName(profile.organizations[0]?.orgName || '');
    setOrgLeadership(Boolean(profile.organizations[0]?.isLeadership));
    setAchTitle(profile.achievements[0]?.title || '');
    setAchLevel(profile.achievements[0]?.level || 'Nasional');
  }, [hydrated, profile]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    const updated: StudentProfile = {
      ...draft,
      personaId: undefined,
      organizations:
        orgRole.trim() || orgName.trim()
          ? [
              {
                role: orgRole.trim() || 'Anggota Aktif',
                orgName: orgName.trim() || 'Organisasi Kampus',
                isLeadership: orgLeadership,
                summary: draft.organizations[0]?.summary || 'Aktif dalam kegiatan mahasiswa.',
              },
            ]
          : [],
      achievements: achTitle.trim()
        ? [{ title: achTitle.trim(), level: achLevel, year: 2026 }]
        : [],
    };

    updateProfile(updated, true);
    showToast('Profil tersimpan, skor rekomendasi diperbarui.', 'success', {
      label: 'Lihat Rekomendasi',
      href: '/rekomendasi',
    });
  };

  const handleSelectPersona = (id: string) => {
    const found = SAMPLE_PERSONAS.find((p) => p.id === id);
    if (!found) return;
    // Hanya mengisi input form — user tetap klik "Simpan Perubahan Profil"
    setDraft({ ...found.profile });
    setOrgRole(found.profile.organizations[0]?.role || '');
    setOrgName(found.profile.organizations[0]?.orgName || '');
    setOrgLeadership(Boolean(found.profile.organizations[0]?.isLeadership));
    setAchTitle(found.profile.achievements[0]?.title || '');
    setAchLevel(found.profile.achievements[0]?.level || 'Nasional');
  };

  return (
    <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#2A8E9E] mb-1">
              Profil &amp; Data Mahasiswa S1
            </p>
            <h1 className="text-[22px] sm:text-[26px] lg:text-[32px] font-normal tracking-[-0.025em] text-[#1D1E20] leading-tight">
              Perbarui profil untuk menghitung ulang kecocokan beasiswa.
            </h1>
          </div>
          <Link
            href="/rekomendasi"
            className="text-[13.5px] font-semibold text-[#2A8E9E] hover:underline"
          >
            Lihat Hasil Rekomendasi &rarr;
          </Link>
        </div>

        {/* Bar Auto-Input 1 Contoh Profil */}
        <section className="bg-white border border-[#D5E5E8] rounded-[20px] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Wand2 className="w-5 h-5 text-[#2A8E9E] shrink-0" strokeWidth={2} />
            <div>
              <p className="text-[14px] font-bold text-[#1D1E20]">Contoh Profil Cepat</p>
              <p className="text-[13px] text-[#516166] tabular-nums">{SAMPLE_PERSONAS[0].tagline}</p>
            </div>
          </div>
          <AutoFillButton
            onFill={() => handleSelectPersona(SAMPLE_PERSONAS[0].id)}
            fillLabel="Isi Contoh Profil"
          />
        </section>

        {/* Form Lengkap Profil */}
        <form onSubmit={handleSave} className="space-y-6">
          <section className="bg-white border border-[#D5E5E8] rounded-[20px] p-4 sm:p-8 space-y-5 sm:space-y-6">
            <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#2A8E9E]">
              1. Data Akademik &amp; Bahasa
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <div className="space-y-1.5">
                <label className="block text-[13.5px] font-semibold text-[#1D1E20]">Nama Lengkap</label>
                <input
                  type="text"
                  value={draft.fullName}
                  onChange={(e) => setDraft({ ...draft, fullName: e.target.value })}
                  className="w-full h-11 px-3.5 rounded-[10px] border border-[#D5E5E8] bg-[#F3F9FA] text-[14px] focus:bg-white focus:border-[#2A8E9E] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[13.5px] font-semibold text-[#1D1E20]">Universitas</label>
                <input
                  type="text"
                  value={draft.university}
                  onChange={(e) => setDraft({ ...draft, university: e.target.value })}
                  className="w-full h-11 px-3.5 rounded-[10px] border border-[#D5E5E8] bg-[#F3F9FA] text-[14px] focus:bg-white focus:border-[#2A8E9E] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[13.5px] font-semibold text-[#1D1E20]">Rumpun Ilmu</label>
                <select
                  value={draft.facultyCluster}
                  onChange={(e) => setDraft({ ...draft, facultyCluster: e.target.value as FacultyCluster })}
                  className="w-full h-11 px-3.5 rounded-[10px] border border-[#D5E5E8] bg-[#F3F9FA] text-[14px] focus:bg-white focus:border-[#2A8E9E] focus:outline-none"
                >
                  <option value="STEM">STEM</option>
                  <option value="Sosial-Humaniora">Sosial-Humaniora</option>
                  <option value="Ekonomi-Bisnis">Ekonomi-Bisnis</option>
                  <option value="Kesehatan">Kesehatan</option>
                  <option value="Pendidikan-Seni">Pendidikan-Seni</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[13.5px] font-semibold text-[#1D1E20]">Jurusan / Prodi</label>
                <input
                  type="text"
                  value={draft.major}
                  onChange={(e) => setDraft({ ...draft, major: e.target.value })}
                  className="w-full h-11 px-3.5 rounded-[10px] border border-[#D5E5E8] bg-[#F3F9FA] text-[14px] focus:bg-white focus:border-[#2A8E9E] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[13.5px] font-semibold text-[#1D1E20]">Semester Saat Ini</label>
                <select
                  value={draft.semester}
                  onChange={(e) => setDraft({ ...draft, semester: Number(e.target.value) })}
                  className="w-full h-11 px-3.5 rounded-[10px] border border-[#D5E5E8] bg-[#F3F9FA] text-[14px] tabular-nums focus:bg-white focus:border-[#2A8E9E] focus:outline-none"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                    <option key={s} value={s}>
                      Semester {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[13.5px] font-semibold text-[#1D1E20]">IPK (Skala 4.00)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max="4"
                  value={draft.gpa ?? ''}
                  onChange={(e) =>
                    setDraft({ ...draft, gpa: e.target.value === '' ? null : Number(e.target.value) })
                  }
                  placeholder="Kosongkan jika belum ada"
                  className="w-full h-11 px-3.5 rounded-[10px] border border-[#D5E5E8] bg-[#F3F9FA] text-[14px] tabular-nums focus:bg-white focus:border-[#2A8E9E] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[13.5px] font-semibold text-[#1D1E20]">Tes Bahasa Inggris</label>
                <select
                  value={draft.englishTestType}
                  onChange={(e) => {
                    const val = e.target.value as EnglishTestType;
                    setDraft({
                      ...draft,
                      englishTestType: val,
                      englishScore: val === 'NONE' ? null : draft.englishScore,
                    });
                  }}
                  className="w-full h-11 px-3.5 rounded-[10px] border border-[#D5E5E8] bg-[#F3F9FA] text-[14px] focus:bg-white focus:border-[#2A8E9E] focus:outline-none"
                >
                  <option value="NONE">Belum ada sertifikat</option>
                  <option value="IELTS">IELTS Academic</option>
                  <option value="TOEFL_ITP">TOEFL ITP</option>
                  <option value="TOEFL_IBT">TOEFL iBT</option>
                  <option value="DUOLINGO">Duolingo English Test</option>
                </select>
              </div>

              {draft.englishTestType !== 'NONE' ? (
                <div className="space-y-1.5">
                  <label className="block text-[13.5px] font-semibold text-[#1D1E20]">Skor Bahasa Inggris</label>
                  <input
                    type="number"
                    step="0.5"
                    value={draft.englishScore ?? ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        englishScore: e.target.value === '' ? null : Number(e.target.value),
                      })
                    }
                    className="w-full h-11 px-3.5 rounded-[10px] border border-[#D5E5E8] bg-[#F3F9FA] text-[14px] tabular-nums focus:bg-white focus:border-[#2A8E9E] focus:outline-none"
                  />
                </div>
              ) : null}

              <div className="space-y-1.5">
                <label className="block text-[13.5px] font-semibold text-[#1D1E20]">Kebutuhan Finansial</label>
                <select
                  value={draft.financialNeedLevel ?? ''}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      financialNeedLevel:
                        e.target.value === '' ? null : (e.target.value as FinancialNeedLevel),
                    })
                  }
                  className="w-full h-11 px-3.5 rounded-[10px] border border-[#D5E5E8] bg-[#F3F9FA] text-[14px] focus:bg-white focus:border-[#2A8E9E] focus:outline-none"
                >
                  <option value="">Belum diisi</option>
                  <option value="TINGGI">Tinggi (Prioritas Bantuan UKT/Ekonomi)</option>
                  <option value="MENENGAH">Menengah</option>
                  <option value="RENDAH">Rendah (Fokus Prestasi/Pengembangan)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[13.5px] font-semibold text-[#1D1E20]">Preferensi Cakupan</label>
                <select
                  value={draft.preferredScope}
                  onChange={(e) => setDraft({ ...draft, preferredScope: e.target.value as ScopePreference })}
                  className="w-full h-11 px-3.5 rounded-[10px] border border-[#D5E5E8] bg-[#F3F9FA] text-[14px] focus:bg-white focus:border-[#2A8E9E] focus:outline-none"
                >
                  <option value="SEMUA">Dalam Negeri &amp; Luar Negeri</option>
                  <option value="DALAM_NEGERI">Dalam Negeri Saja</option>
                  <option value="LUAR_NEGERI">Luar Negeri Saja</option>
                </select>
              </div>
            </div>

            <label className="inline-flex items-center gap-2.5 text-[14px] text-[#1D1E20] cursor-pointer">
              <input
                type="checkbox"
                checked={draft.hasKipKOrSktm}
                onChange={(e) => setDraft({ ...draft, hasKipKOrSktm: e.target.checked })}
                className="w-4 h-4 accent-[#2A8E9E]"
              />
              <span>Memiliki SKTM / dokumen dukungan ekonomi / KIP-K</span>
            </label>
          </section>

          <section className="bg-white border border-[#D5E5E8] rounded-[20px] p-4 sm:p-8 space-y-5 sm:space-y-6">
            <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#2A8E9E]">
              2. Pengalaman Organisasi, Prestasi, &amp; Riset
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="block text-[13.5px] font-semibold text-[#1D1E20]">Peran Organisasi</label>
                <input
                  type="text"
                  value={orgRole}
                  onChange={(e) => setOrgRole(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-[10px] border border-[#D5E5E8] bg-[#F3F9FA] text-[14px] focus:bg-white focus:border-[#2A8E9E] focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-[13.5px] font-semibold text-[#1D1E20]">Nama Organisasi</label>
                <input
                  type="text"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-[10px] border border-[#D5E5E8] bg-[#F3F9FA] text-[14px] focus:bg-white focus:border-[#2A8E9E] focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-[13.5px] font-semibold text-[#1D1E20]">Prestasi / Lomba Utama</label>
                <input
                  type="text"
                  value={achTitle}
                  onChange={(e) => setAchTitle(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-[10px] border border-[#D5E5E8] bg-[#F3F9FA] text-[14px] focus:bg-white focus:border-[#2A8E9E] focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-[13.5px] font-semibold text-[#1D1E20]">Tingkat Prestasi</label>
                <select
                  value={achLevel}
                  onChange={(e) => setAchLevel(e.target.value as 'Kampus' | 'Nasional' | 'Internasional')}
                  className="w-full h-11 px-3.5 rounded-[10px] border border-[#D5E5E8] bg-[#F3F9FA] text-[14px] focus:bg-white focus:border-[#2A8E9E] focus:outline-none"
                >
                  <option value="Kampus">Kampus</option>
                  <option value="Nasional">Nasional</option>
                  <option value="Internasional">Internasional</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="block text-[13.5px] font-semibold text-[#1D1E20]">Ringkasan Riset / Proyek</label>
                <textarea
                  rows={3}
                  value={draft.researchSummary}
                  onChange={(e) => setDraft({ ...draft, researchSummary: e.target.value })}
                  className="w-full p-3.5 rounded-[10px] border border-[#D5E5E8] bg-[#F3F9FA] text-[14px] focus:bg-white focus:border-[#2A8E9E] focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-[13.5px] font-semibold text-[#1D1E20]">Aktivitas Sosial / Volunteering</label>
                <textarea
                  rows={3}
                  value={draft.volunteeringSummary}
                  onChange={(e) => setDraft({ ...draft, volunteeringSummary: e.target.value })}
                  className="w-full p-3.5 rounded-[10px] border border-[#D5E5E8] bg-[#F3F9FA] text-[14px] focus:bg-white focus:border-[#2A8E9E] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-6">
              <label className="inline-flex items-center gap-2.5 text-[14px] text-[#1D1E20] cursor-pointer">
                <input
                  type="checkbox"
                  checked={orgLeadership}
                  onChange={(e) => setOrgLeadership(e.target.checked)}
                  className="w-4 h-4 accent-[#2A8E9E]"
                />
                <span>Memegang peran kepemimpinan inti</span>
              </label>

              <label className="inline-flex items-center gap-2.5 text-[14px] text-[#1D1E20] cursor-pointer">
                <input
                  type="checkbox"
                  checked={draft.hasResearchOrPublication}
                  onChange={(e) => setDraft({ ...draft, hasResearchOrPublication: e.target.checked })}
                  className="w-4 h-4 accent-[#2A8E9E]"
                />
                <span>Memiliki pengalaman riset / publikasi</span>
              </label>
            </div>
          </section>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="text-[13px] text-[#516166]">
              Skor kecocokan otomatis diperbarui saat disimpan.
            </span>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] px-6 rounded-[10px] bg-[#2A8E9E] text-white text-[14.5px] font-semibold hover:bg-[#227785] transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>Simpan Perubahan Profil</span>
            </button>
          </div>
        </form>
      </div>
  );
}
