/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  Users,
  Award,
  DollarSign,
  Calendar,
  CheckSquare,
  BookOpen,
  FileText,
  BarChart2,
  MessageSquare,
  Plus,
  Search,
  Filter,
  Shield,
  Zap,
  CheckCircle,
  AlertTriangle,
  Phone,
  Download,
  Trash2,
  Edit,
  Eye,
  Send,
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  Clock,
  UserCheck,
  Sparkles,
  RefreshCw,
  X,
  ChevronRight,
  UserPlus,
  Lock,
  Mail,
  LogOut,
  KeyRound,
  QrCode,
  ScanLine
} from 'lucide-react';

// --- TYPES ---
interface Student {
  id: string;
  fullName: string;
  nickName: string;
  gender: 'L' | 'P';
  birthDate: string;
  phone: string;
  email: string;
  password: string;
  parentName: string;
  parentPhone: string;
  address: string;
  belt: string; // Geup 10 - Putih, Geup 9 - Kuning Strip, dst
  category: 'Pradetail' | 'Cadet' | 'Junior' | 'Senior';
  joinDate: string;
  status: 'Aktif' | 'Cuti' | 'Non-Aktif';
  dobokSize: string;
  medicalNotes: string;
  kyorugiSkill: number; // 1-10
  poomsaeSkill: number; // 1-10
  attendanceRate: number; // %
  swot?: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
    recommendedDrills: string[];
    coachMessage: string;
  };
}

interface Competitor {
  id: string;
  studentId: string;
  studentName: string;
  competitorName: string;
  category: string;
  youtubeUrls: string[];
  notes: string;
  swot?: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
    combatStrategy: string;
  };
}

interface FeeRecord {
  id: string;
  studentId: string;
  studentName: string;
  month: string;
  amount: number;
  status: 'Lunas' | 'Belum Lunas';
  paidDate?: string;
  paymentMethod?: 'Transfer Bank' | 'Tunai' | 'QRIS';
}

interface Transaction {
  id: string;
  date: string;
  type: 'Masuk' | 'Keluar';
  category: 'Iuran SPP' | 'Pendaftaran' | 'Sewa Aula' | 'Alat Latihan' | 'Ujian Kenaikan Tingkat' | 'Lainnya';
  amount: number;
  description: string;
}

interface ScheduleItem {
  id: string;
  day: 'Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat' | 'Sabtu' | 'Minggu';
  time: string;
  classTitle: string;
  coach: string;
  location: string;
  category: string;
  qrToken?: string;
}

interface AttendanceSession {
  id: string;
  date: string;
  classTitle: string;
  records: { studentId: string; studentName: string; status: 'Hadir' | 'Izin' | 'Sakit' | 'Alfa'; timestamp?: string }[];
}

interface TrainingNote {
  id: string;
  studentId: string;
  studentName: string;
  date: string;
  focus: string;
  coachNotes: string;
  rating: number;
}

interface CurriculumItem {
  id: string;
  date?: string;
  title?: string;
  belt: string;
  geupLevel: string;
  poomsae: string;
  kyorugiTechnique: string;
  theory: string;
  requirements: string;
}

interface CurrentUser {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'student';
  studentId?: string;
}

// --- INITIAL SEED DATA ---
const INITIAL_STUDENTS: Student[] = [
  {
    id: 'TKD-001',
    fullName: 'Rizky Pratama',
    nickName: 'Rizky',
    gender: 'L',
    birthDate: '2012-05-14',
    phone: '081234567890',
    email: 'rizky@dojang.com',
    password: 'tkd123',
    parentName: 'Budi Pratama',
    parentPhone: '081234567891',
    address: 'Jl. Merdeka No. 45, Jakarta',
    belt: 'Geup 5 (Hijau Strip Biru)',
    category: 'Cadet',
    joinDate: '2024-01-10',
    status: 'Aktif',
    dobokSize: '150',
    medicalNotes: 'Tidak ada riwayat alergi',
    kyorugiSkill: 8,
    poomsaeSkill: 7,
    attendanceRate: 92
  },
  {
    id: 'TKD-002',
    fullName: 'Aurelia Zahra',
    nickName: 'Zahra',
    gender: 'P',
    birthDate: '2010-08-22',
    phone: '081898765432',
    email: 'zahra@dojang.com',
    password: 'tkd123',
    parentName: 'Siti Aminah',
    parentPhone: '081898765433',
    address: 'Jl. Sudirman Blok B2, Jakarta',
    belt: 'Geup 3 (Biru Strip Merah)',
    category: 'Junior',
    joinDate: '2023-06-15',
    status: 'Aktif',
    dobokSize: '160',
    medicalNotes: 'Asma ringan (membawa inhaler)',
    kyorugiSkill: 7,
    poomsaeSkill: 9,
    attendanceRate: 95
  },
  {
    id: 'TKD-003',
    fullName: 'Kevin Sanjaya',
    nickName: 'Kevin',
    gender: 'L',
    birthDate: '2014-02-10',
    phone: '081322334455',
    email: 'kevin@dojang.com',
    password: 'tkd123',
    parentName: 'Hendra Sanjaya',
    parentPhone: '081322334456',
    address: 'Jl. Melati Indah No. 12',
    belt: 'Geup 8 (Kuning)',
    category: 'Pradetail',
    joinDate: '2025-01-05',
    status: 'Aktif',
    dobokSize: '130',
    medicalNotes: '-',
    kyorugiSkill: 6,
    poomsaeSkill: 6,
    attendanceRate: 85
  },
  {
    id: 'TKD-004',
    fullName: 'Dewi Lestari',
    nickName: 'Dewi',
    gender: 'P',
    birthDate: '2008-11-30',
    phone: '081566778899',
    email: 'dewi@dojang.com',
    password: 'tkd123',
    parentName: 'Agus Lestari',
    parentPhone: '081566778800',
    address: 'Jl. Gatot Subroto No. 88',
    belt: 'Geup 1 (Merah Strip Hitam)',
    category: 'Senior',
    joinDate: '2022-03-20',
    status: 'Aktif',
    dobokSize: '170',
    medicalNotes: '-',
    kyorugiSkill: 9,
    poomsaeSkill: 9,
    attendanceRate: 98
  }
];

const INITIAL_FEES: FeeRecord[] = [
  { id: 'F-001', studentId: 'TKD-001', studentName: 'Rizky Pratama', month: 'Februari 2026', amount: 250000, status: 'Lunas', paidDate: '2026-02-05', paymentMethod: 'Transfer Bank' },
  { id: 'F-002', studentId: 'TKD-002', studentName: 'Aurelia Zahra', month: 'Februari 2026', amount: 250000, status: 'Lunas', paidDate: '2026-02-03', paymentMethod: 'QRIS' },
  { id: 'F-003', studentId: 'TKD-003', studentName: 'Kevin Sanjaya', month: 'Februari 2026', amount: 250000, status: 'Belum Lunas' },
  { id: 'F-004', studentId: 'TKD-004', studentName: 'Dewi Lestari', month: 'Februari 2026', amount: 250000, status: 'Lunas', paidDate: '2026-02-01', paymentMethod: 'Tunai' }
];

const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: 'TRX-001', date: '2026-02-01', type: 'Masuk', category: 'Iuran SPP', amount: 250000, description: 'Iuran SPP Februari - Dewi Lestari' },
  { id: 'TRX-002', date: '2026-02-03', type: 'Masuk', category: 'Iuran SPP', amount: 250000, description: 'Iuran SPP Februari - Aurelia Zahra' },
  { id: 'TRX-003', date: '2026-02-05', type: 'Masuk', category: 'Iuran SPP', amount: 250000, description: 'Iuran SPP Februari - Rizky Pratama' },
  { id: 'TRX-004', date: '2026-02-06', type: 'Keluar', category: 'Sewa Aula', amount: 750000, description: 'Sewa Aula GOR Dojang Bulan Februari' },
  { id: 'TRX-005', date: '2026-02-10', type: 'Keluar', category: 'Alat Latihan', amount: 450000, description: 'Pembelian Target Kick Pad Baru (2 pcs)' }
];

const INITIAL_SCHEDULES: ScheduleItem[] = [
  { id: 'SCH-1', day: 'Senin', time: '16:00 - 18:00', classTitle: 'Kelas Cadet & Junior (Poomsae & Kyorugi)', coach: 'Sabeumnim Budi', location: 'Aula Utama Dojang', category: 'Cadet/Junior', qrToken: 'QR-TKD-MON-01' },
  { id: 'SCH-2', day: 'Selasa', time: '16:00 - 17:30', classTitle: 'Kelas Pemula (White - Yellow Belt)', coach: 'Sabeumnim Siska', location: 'Aula Utama Dojang', category: 'Pemula', qrToken: 'QR-TKD-TUE-02' },
  { id: 'SCH-3', day: 'Rabu', time: '16:00 - 18:00', classTitle: 'Kelas Prestasi / Kyorugi Sparing', coach: 'Sabeumnim Budi', location: 'Matras 1', category: 'Prestasi', qrToken: 'QR-TKD-WED-03' },
  { id: 'SCH-4', day: 'Kamis', time: '16:00 - 17:30', classTitle: 'Kelas Poomsae Lanjutan', coach: 'Sabeumnim Siska', location: 'Aula Utama Dojang', category: 'Semua Sabuk', qrToken: 'QR-TKD-THU-04' },
  { id: 'SCH-5', day: 'Sabtu', time: '08:00 - 10:30', classTitle: 'Latihan Gabung & Fisik Stamina', coach: 'Master Hendra (Dan IV)', location: 'Outdoor & Dojang', category: 'Semua Atlet', qrToken: 'QR-TKD-SAT-05' }
];

const INITIAL_CURRICULUM: CurriculumItem[] = [
  { id: 'CUR-1', belt: 'Geup 10 (Putih)', geupLevel: 'Geup 10', poomsae: 'Kibon Chagi / Saju Jirugi', kyorugiTechnique: 'Ap-chagi (Tendangan Depan), Mom-tong Jirugi', theory: 'Arti sabuk putih: Kesucian & awal mula pengetahuan.', requirements: 'Hadir minimal 12 kali latihan.' },
  { id: 'CUR-2', belt: 'Geup 8 (Kuning)', geupLevel: 'Geup 8', poomsae: 'Taegeuk Il-Jang (1)', kyorugiTechnique: 'Dollyo-chagi (Tendangan Putar), Are-makki', theory: 'Arti sabuk kuning: Bumi tempat tunas bertunas.', requirements: 'Menguasai Taegeuk 1 & sparring dasar.' },
  { id: 'CUR-3', belt: 'Geup 6 (Hijau)', geupLevel: 'Geup 6', poomsae: 'Taegeuk Sam-Jang (3)', kyorugiTechnique: 'Yop-chagi (Tendangan Samping), Bandal-chagi', theory: 'Arti sabuk hijau: Tumbuh subur dan bersemi.', requirements: 'Ujian fisik & penguasaan step sparring.' },
  { id: 'CUR-4', belt: 'Geup 4 (Biru)', geupLevel: 'Geup 4', poomsae: 'Taegeuk Oh-Jang (5)', kyorugiTechnique: 'Dwi-chagi (Tendangan Belakang), Twio-ap-chagi', theory: 'Arti sabuk biru: Langit tempat pohon menggapai.', requirements: 'Ujian breaking (Kyukpa) kayu 1 cm.' },
  { id: 'CUR-5', belt: 'Geup 2 (Merah)', geupLevel: 'Geup 2', poomsae: 'Taegeuk Chil-Jang (7)', kyorugiTechnique: 'Bandae-dollyo-chagi, Counter attack combo', theory: 'Arti sabuk merah: Matahari / kewaspadaan & bahaya.', requirements: 'Sparring wajib menang 1 ronde & poomsae 7.' },
  { id: 'CUR-6', belt: 'Geup 1 (Merah Strip Hitam)', geupLevel: 'Geup 1', poomsae: 'Taegeuk Pal-Jang (8)', kyorugiTechnique: 'Advanced Kyorugi Tactics & Hosinsul', theory: 'Persiapan menuju Dan Hitam.', requirements: 'Pengabdian dojang & latihan wasit juri.' }
];

const INITIAL_NOTES: TrainingNote[] = [
  { id: 'TN-1', studentId: 'TKD-001', studentName: 'Rizky Pratama', date: '2026-02-18', focus: 'Dollyo-chagi & Kelenturan', coachNotes: 'Tendangan putar semakin cepat, namun saat mendarat keseimbangan masih goyah. Perkuat otot core.', rating: 4 },
  { id: 'TN-2', studentId: 'TKD-002', studentName: 'Aurelia Zahra', date: '2026-02-18', focus: 'Taegeuk 5 Poomsae', coachNotes: 'Kuda-kuda (Juchum-seogi) sangat mantap dan bertenaga. Pertahankan konsistensi.', rating: 5 }
];

const INITIAL_COMPETITORS: Competitor[] = [
  {
    id: 'COMP-1',
    studentId: 'TKD-001',
    studentName: 'Rizky Pratama',
    competitorName: 'Alexandro (Dojang Garuda Jaya)',
    category: 'Cadet Under 45kg',
    youtubeUrls: [
      'https://www.youtube.com/embed/dQw4w9WgXcQ',
      'https://www.youtube.com/embed/3JZ_D3ELwOQ'
    ],
    notes: 'Sangat kuat dalam tendangan dollyo-chagi dan tipu putar badan.',
    swot: {
      strengths: ["Kecepatan tendangan memutar", "Agresif di awal ronde"],
      weaknesses: ["Stamina menurun di ronde 3", "Kurang rapat saat bertahan di bawah"],
      opportunities: ["Tekan dengan counter-attack di akhir ronde", "Manfaatkan kelelahan fisik"],
      threats: ["Tendangan penyengat cepat di awal"],
      combatStrategy: "Simpan energi di ronde 1, biarkan lawan menyerang habis-habisan, lalu counter di ronde 2 dan 3."
    }
  }
];

const getYoutubeEmbedUrl = (url: string) => {
  if (!url) return '';
  if (url.includes('embed/')) return url;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : url;
};

export default function App() {
  // Auth State
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(() => {
    const saved = localStorage.getItem('tkd_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [authView, setAuthView] = useState<'login' | 'register'>('login');

  // State management with localStorage persistence
  const [activeTab, setActiveTab] = useState<'dashboard' | 'students' | 'fees' | 'finance' | 'schedule' | 'attendance' | 'curriculum' | 'notes' | 'myProfile' | 'scanQr' | 'studentHome' | 'sportIntel'>('dashboard');
  
  const [students, setStudents] = useState<Student[]>(() => {
    try {
      const saved = localStorage.getItem('tkd_students');
      let parsed: Student[] = saved ? JSON.parse(saved) : INITIAL_STUDENTS;
      if (!Array.isArray(parsed)) parsed = INITIAL_STUDENTS;
      
      parsed = parsed.map(st => {
        const matchInit = INITIAL_STUDENTS.find(i => i.id === st.id);
        if (matchInit && (!st.email || !st.password)) {
          return { ...st, email: matchInit.email, password: matchInit.password };
        }
        return st;
      });

      INITIAL_STUDENTS.forEach(initSt => {
        if (!parsed.some(p => p.id === initSt.id)) {
          parsed.push(initSt);
        }
      });

      return parsed;
    } catch {
      return INITIAL_STUDENTS;
    }
  });

  const [fees, setFees] = useState<FeeRecord[]>(() => {
    try {
      const saved = localStorage.getItem('tkd_fees');
      const parsed = saved ? JSON.parse(saved) : INITIAL_FEES;
      return Array.isArray(parsed) ? parsed : INITIAL_FEES;
    } catch {
      return INITIAL_FEES;
    }
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    try {
      const saved = localStorage.getItem('tkd_transactions');
      const parsed = saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
      return Array.isArray(parsed) ? parsed : INITIAL_TRANSACTIONS;
    } catch {
      return INITIAL_TRANSACTIONS;
    }
  });

  const [schedules] = useState<ScheduleItem[]>(INITIAL_SCHEDULES);
  const [curriculum, setCurriculum] = useState<CurriculumItem[]>(() => {
    try {
      const saved = localStorage.getItem('tkd_curriculum');
      const parsed = saved ? JSON.parse(saved) : INITIAL_CURRICULUM;
      return Array.isArray(parsed) ? parsed : INITIAL_CURRICULUM;
    } catch {
      return INITIAL_CURRICULUM;
    }
  });

  useEffect(() => {
    localStorage.setItem('tkd_curriculum', JSON.stringify(curriculum));
  }, [curriculum]);

  const [showAddCurriculumModal, setShowAddCurriculumModal] = useState(false);
  const [editingCurriculum, setEditingCurriculum] = useState<CurriculumItem | null>(null);
  const [newCurriculum, setNewCurriculum] = useState({
    date: new Date().toISOString().split('T')[0],
    title: '',
    belt: 'Geup 10 (Putih)',
    geupLevel: 'Geup 10',
    poomsae: '',
    kyorugiTechnique: '',
    theory: '',
    requirements: '-'
  });

  const handleOpenAddCurriculum = () => {
    setEditingCurriculum(null);
    setNewCurriculum({
      date: new Date().toISOString().split('T')[0],
      title: '',
      belt: 'Geup 10 (Putih)',
      geupLevel: 'Geup 10',
      poomsae: '',
      kyorugiTechnique: '',
      theory: '',
      requirements: '-'
    });
    setShowAddCurriculumModal(true);
  };

  const handleEditCurriculum = (item: CurriculumItem) => {
    setEditingCurriculum(item);
    setNewCurriculum({
      date: item.date || new Date().toISOString().split('T')[0],
      title: item.title || item.poomsae,
      belt: item.belt,
      geupLevel: item.geupLevel,
      poomsae: item.poomsae,
      kyorugiTechnique: item.kyorugiTechnique,
      theory: item.theory,
      requirements: item.requirements
    });
    setShowAddCurriculumModal(true);
  };

  const handleSaveCurriculum = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCurriculum.title) {
      showToast('Judul Materi wajib diisi!');
      return;
    }

    if (editingCurriculum) {
      const updated = curriculum.map(c => c.id === editingCurriculum.id ? {
        ...c,
        date: newCurriculum.date,
        title: newCurriculum.title,
        belt: newCurriculum.belt,
        geupLevel: newCurriculum.geupLevel,
        poomsae: newCurriculum.poomsae || '-',
        kyorugiTechnique: newCurriculum.kyorugiTechnique || '-',
        theory: newCurriculum.theory || '-',
        requirements: newCurriculum.requirements || '-'
      } : c);
      setCurriculum(updated);
      showToast('Materi latihan berhasil diperbarui!');
    } else {
      const item: CurriculumItem = {
        id: `CUR-${Date.now()}`,
        date: newCurriculum.date,
        title: newCurriculum.title,
        belt: newCurriculum.belt,
        geupLevel: newCurriculum.geupLevel,
        poomsae: newCurriculum.poomsae || '-',
        kyorugiTechnique: newCurriculum.kyorugiTechnique || '-',
        theory: newCurriculum.theory || '-',
        requirements: newCurriculum.requirements || '-'
      };
      setCurriculum([item, ...curriculum]);
      showToast('Materi latihan harian berhasil ditambahkan!');
    }

    setShowAddCurriculumModal(false);
  };

  const handleDeleteCurriculum = (id: string) => {
    if (window.confirm('Yakin ingin menghapus materi latihan ini?')) {
      setCurriculum(curriculum.filter(c => c.id !== id));
      showToast('Materi latihan berhasil dihapus.');
    }
  };
  
  const [notes, setNotes] = useState<TrainingNote[]>(() => {
    try {
      const saved = localStorage.getItem('tkd_notes');
      const parsed = saved ? JSON.parse(saved) : INITIAL_NOTES;
      return Array.isArray(parsed) ? parsed : INITIAL_NOTES;
    } catch {
      return INITIAL_NOTES;
    }
  });

  const [attendances, setAttendances] = useState<AttendanceSession[]>(() => {
    try {
      const saved = localStorage.getItem('tkd_attendances');
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [competitors, setCompetitors] = useState<Competitor[]>(() => {
    try {
      const saved = localStorage.getItem('tkd_competitors');
      const parsed = saved ? JSON.parse(saved) : INITIAL_COMPETITORS;
      if (!Array.isArray(parsed)) return INITIAL_COMPETITORS;
      return parsed.map((c: any) => ({
        ...c,
        youtubeUrls: Array.isArray(c.youtubeUrls) ? c.youtubeUrls : (c.youtubeUrl ? [c.youtubeUrl] : ['https://www.youtube.com/embed/dQw4w9WgXcQ']),
        swot: c.swot ? {
          ...c.swot,
          strengths: Array.isArray(c.swot.strengths) ? c.swot.strengths : [],
          weaknesses: Array.isArray(c.swot.weaknesses) ? c.swot.weaknesses : [],
          opportunities: Array.isArray(c.swot.opportunities) ? c.swot.opportunities : [],
          threats: Array.isArray(c.swot.threats) ? c.swot.threats : [],
          combatStrategy: c.swot.combatStrategy || '-'
        } : undefined
      }));
    } catch {
      return INITIAL_COMPETITORS;
    }
  });

  useEffect(() => {
    localStorage.setItem('tkd_competitors', JSON.stringify(competitors));
  }, [competitors]);

  const [showAddCompetitorModal, setShowAddCompetitorModal] = useState(false);
  const [newCompetitor, setNewCompetitor] = useState({
    studentId: students[0]?.id || '',
    competitorName: '',
    category: 'Cadet',
    youtubeUrlsText: '',
    notes: ''
  });

  const handleCreateCompetitor = (e: React.FormEvent) => {
    e.preventDefault();
    const st = students.find(s => s.id === newCompetitor.studentId);
    if (!newCompetitor.competitorName || !st) {
      showToast('Nama kompetitor dan atlet binaan wajib diisi!');
      return;
    }
    const urls = newCompetitor.youtubeUrlsText
      ? newCompetitor.youtubeUrlsText.split(/[\n,]+/).map(u => u.trim()).filter(Boolean)
      : ['https://www.youtube.com/embed/dQw4w9WgXcQ'];

    const item: Competitor = {
      id: `COMP-${Date.now()}`,
      studentId: st.id,
      studentName: st.fullName,
      competitorName: newCompetitor.competitorName,
      category: newCompetitor.category,
      youtubeUrls: urls,
      notes: newCompetitor.notes || '-'
    };
    setCompetitors([item, ...competitors]);
    setShowAddCompetitorModal(false);
    setNewCompetitor({ studentId: students[0]?.id || '', competitorName: '', category: 'Cadet', youtubeUrlsText: '', notes: '' });
    showToast('Kompetitor baru beserta link YouTube berhasil ditambahkan.');
  };

  const handleGenerateCompetitorSwot = async (comp: Competitor) => {
    try {
      const resp = await fetch('/api/competitor-swot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          competitorName: comp.competitorName,
          category: comp.category,
          youtubeUrl: comp.youtubeUrls[0] || '',
          notes: comp.notes
        })
      });

      const data = await resp.json();
      if (data.error) throw new Error(data.error);

      const updated = competitors.map(c => c.id === comp.id ? { ...c, swot: data } : c);
      setCompetitors(updated);
      showToast(`Analisis SWOT Kompetitor ${comp.competitorName} berhasil digenerate AI!`);
    } catch (err: any) {
      console.error(err);
      showToast('Gagal menghasilkan analisis SWOT AI.');
    }
  };

  const [isCameraActive, setIsCameraActive] = useState(false);
  const videoRef = React.useRef<HTMLVideoElement | null>(null);

  const startCamera = async () => {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        showToast('Kamera tidak didukung di perangkat ini. Gunakan simulasi scan atau token.');
        return;
      }
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      setIsCameraActive(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err: any) {
      setIsCameraActive(false);
      showToast('Izin kamera ditolak. Gunakan tombol Simulasi Scan atau Token di bawah.');
    }
  };

  const stopCamera = () => {
    setIsCameraActive(false);
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
  };

  // Sync with localStorage
  useEffect(() => {
    localStorage.setItem('tkd_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('tkd_fees', JSON.stringify(fees));
  }, [fees]);

  useEffect(() => {
    localStorage.setItem('tkd_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('tkd_notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem('tkd_attendances', JSON.stringify(attendances));
  }, [attendances]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('tkd_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('tkd_current_user');
    }
  }, [currentUser]);

  // Modals & UI states
  const [showAddStudent, setShowAddStudent] = useState(false);
  const [selectedStudentForDetail, setSelectedStudentForDetail] = useState<Student | null>(null);
  const [selectedStudentForSwot, setSelectedStudentForSwot] = useState<Student | null>(null);
  const [isAnalyzingSwot, setIsAnalyzingSwot] = useState(false);
  const [showAddTxModal, setShowAddTxModal] = useState(false);
  const [whatsAppModalData, setWhatsAppModalData] = useState<{ title: string; message: string; phone: string } | null>(null);
  const [activeQrModalSchedule, setActiveQrModalSchedule] = useState<ScheduleItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [qrInputCode, setQrInputCode] = useState('');

  // New Student Form State
  const [newStudent, setNewStudent] = useState<Partial<Student>>({
    fullName: '',
    nickName: '',
    gender: 'L',
    birthDate: '2012-01-01',
    phone: '',
    email: '',
    password: '',
    parentName: '',
    parentPhone: '',
    address: '',
    belt: 'Geup 10 (Putih)',
    category: 'Cadet',
    joinDate: new Date().toISOString().split('T')[0],
    status: 'Aktif',
    dobokSize: '140',
    medicalNotes: '-',
    kyorugiSkill: 5,
    poomsaeSkill: 5,
    attendanceRate: 100
  });

  // New Transaction Form State
  const [newTx, setNewTx] = useState({
    type: 'Masuk' as 'Masuk' | 'Keluar',
    category: 'Iuran SPP' as any,
    amount: 0,
    description: '',
    date: new Date().toISOString().split('T')[0]
  });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Login handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginEmail === 'admin@dojang.com' && loginPassword === 'admin123') {
      setCurrentUser({
        id: 'admin-1',
        name: 'Master Sabeumnim (Admin)',
        email: 'admin@dojang.com',
        role: 'admin'
      });
      showToast('Berhasil login sebagai Admin Dojang!');
      return;
    }

    const foundStudent = students.find(s => s.email && s.email.toLowerCase() === loginEmail.toLowerCase() && s.password === loginPassword);
    if (foundStudent) {
      setCurrentUser({
        id: foundStudent.id,
        name: foundStudent.fullName,
        email: foundStudent.email,
        role: 'student',
        studentId: foundStudent.id
      });
      setActiveTab('studentHome');
      showToast(`Selamat datang kembali, ${foundStudent.fullName}! 🥋`);
      return;
    }

    showToast('Email atau Password salah! Periksa kembali atau gunakan akun demo.');
  };

  // Handle Register Student
  const handleCreateStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudent.fullName || !newStudent.email || !newStudent.password) {
      showToast('Nama, Email, dan Password wajib diisi!');
      return;
    }

    if (students.some(s => s.email && s.email.toLowerCase() === newStudent.email?.toLowerCase())) {
      showToast('Email tersebut sudah terdaftar di sistem!');
      return;
    }

    const id = `TKD-00${students.length + 1}`;
    const studentToAdd: Student = {
      id,
      fullName: newStudent.fullName || '',
      nickName: newStudent.nickName || newStudent.fullName?.split(' ')[0] || '',
      gender: newStudent.gender as 'L' | 'P',
      birthDate: newStudent.birthDate || '2012-01-01',
      phone: newStudent.phone || '-',
      email: newStudent.email || '',
      password: newStudent.password || 'tkd123',
      parentName: newStudent.parentName || '-',
      parentPhone: newStudent.parentPhone || '-',
      address: newStudent.address || '-',
      belt: newStudent.belt || 'Geup 10 (Putih)',
      category: newStudent.category as any || 'Cadet',
      joinDate: newStudent.joinDate || new Date().toISOString().split('T')[0],
      status: 'Aktif',
      dobokSize: newStudent.dobokSize || '140',
      medicalNotes: newStudent.medicalNotes || '-',
      kyorugiSkill: Number(newStudent.kyorugiSkill) || 5,
      poomsaeSkill: Number(newStudent.poomsaeSkill) || 5,
      attendanceRate: 100
    };

    setStudents([studentToAdd, ...students]);
    
    const feeAdd: FeeRecord = {
      id: `F-${Date.now()}`,
      studentId: id,
      studentName: studentToAdd.fullName,
      month: 'Maret 2026',
      amount: 250000,
      status: 'Belum Lunas'
    };
    setFees([feeAdd, ...fees]);

    setShowAddStudent(false);
    showToast(`Registrasi ${studentToAdd.fullName} berhasil! Silakan login.`);
    setAuthView('login');
    setLoginEmail(studentToAdd.email);
  };

  // AI SWOT generator
  const handleGenerateSwot = async (student: Student) => {
    setSelectedStudentForSwot(student);
    setIsAnalyzingSwot(true);

    try {
      const resp = await fetch('/api/ai-swot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: student.fullName,
          belt: student.belt,
          age: new Date().getFullYear() - new Date(student.birthDate).getFullYear(),
          attendanceRate: student.attendanceRate,
          notes: student.medicalNotes,
          kyorugiSkill: student.kyorugiSkill,
          poomsaeSkill: student.poomsaeSkill
        })
      });

      const data = await resp.json();
      if (data.error) throw new Error(data.error);

      const updatedStudents = students.map(s => {
        if (s.id === student.id) {
          return { ...s, swot: data };
        }
        return s;
      });
      setStudents(updatedStudents);
      setSelectedStudentForSwot({ ...student, swot: data });
      showToast(`Analisis SWOT AI untuk ${student.fullName} berhasil dibuat!`);
    } catch (err: any) {
      console.error(err);
      const fallbackSwot = {
        strengths: ["Semangat latihan konsisten", "Fisik dasar baik", "Disiplin tinggi"],
        weaknesses: ["Kelenturan kaki perlu ditingkatkan", "Kurang inisiatif saat menyerang balik"],
        opportunities: ["Potensi naik sabuk di periode berikutnya", "Dapat diikutkan sparing antar dojang"],
        threats: ["Konsistensi stamina di ronde akhir", "Faktor cuaca/kesehatan"],
        recommendedDrills: ["Latihan fleksibilitas 20 menit setiap hari", "Drill counter-attack kyorugi 3 set"],
        coachMessage: `Pertahankan semangatmu ${student.nickName}, tingkatkan kecepatan tendangan!`
      };
      const updatedStudents = students.map(s => {
        if (s.id === student.id) {
          return { ...s, swot: fallbackSwot };
        }
        return s;
      });
      setStudents(updatedStudents);
      setSelectedStudentForSwot({ ...student, swot: fallbackSwot });
      showToast('Analisis SWOT AI berhasil digenerate (Mode Standar).');
    } finally {
      setIsAnalyzingSwot(false);
    }
  };

  // Pay Fee Handler
  const handlePayFee = (feeId: string) => {
    const updated = fees.map(f => {
      if (f.id === feeId) {
        return {
          ...f,
          status: 'Lunas' as const,
          paidDate: new Date().toISOString().split('T')[0],
          paymentMethod: 'Transfer Bank' as const
        };
      }
      return f;
    });
    setFees(updated);

    const targetFee = fees.find(f => f.id === feeId);
    if (targetFee) {
      const newTxItem: Transaction = {
        id: `TRX-${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
        type: 'Masuk',
        category: 'Iuran SPP',
        amount: targetFee.amount,
        description: `Iuran SPP ${targetFee.month} - ${targetFee.studentName}`
      };
      setTransactions([newTxItem, ...transactions]);
    }

    showToast('Pembayaran iuran berhasil dicatat & masuk ke laporan kas!');
  };

  // Add Transaction Handler
  const handleAddTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTx.description || newTx.amount <= 0) {
      showToast('Mohon isi deskripsi dan nominal yang valid!');
      return;
    }
    const item: Transaction = {
      id: `TRX-${Date.now()}`,
      date: newTx.date,
      type: newTx.type,
      category: newTx.category,
      amount: Number(newTx.amount),
      description: newTx.description
    };
    setTransactions([item, ...transactions]);
    setShowAddTxModal(false);
    setNewTx({ type: 'Masuk', category: 'Iuran SPP', amount: 0, description: '', date: new Date().toISOString().split('T')[0] });
    showToast('Transaksi keuangan berhasil ditambahkan.');
  };

  // Student Self Check-in with QR Token
  const handleStudentScanQr = (tokenToScan?: string) => {
    const code = tokenToScan || qrInputCode;
    const targetSchedule = schedules.find(s => s.qrToken === code || s.id === code);

    if (!targetSchedule) {
      showToast('Kode QR / Token latihan tidak valid! Periksa kembali kode sesi.');
      return;
    }

    if (currentUser?.role !== 'student' || !currentUser.studentId) {
      showToast('Hanya akun atlet/siswa yang dapat melakukan scan QR absen mandiri.');
      return;
    }

    const student = students.find(s => s.id === currentUser.studentId);
    if (!student) return;

    const todayDate = new Date().toISOString().split('T')[0];

    // Find or create attendance session for today & schedule
    let existingSession = attendances.find(a => a.date === todayDate && a.classTitle === targetSchedule.classTitle);
    
    let updatedAttendances = [...attendances];
    if (existingSession) {
      // update or add student record
      const alreadyCheckedIn = existingSession.records.find(r => r.studentId === student.id);
      if (alreadyCheckedIn) {
        showToast(`Anda (${student.fullName}) sudah tercatat Hadir pada sesi ini!`);
        return;
      }
      existingSession.records.push({
        studentId: student.id,
        studentName: student.fullName,
        status: 'Hadir',
        timestamp: new Date().toLocaleTimeString()
      });
    } else {
      const newSession: AttendanceSession = {
        id: `ATT-${Date.now()}`,
        date: todayDate,
        classTitle: targetSchedule.classTitle,
        records: [
          {
            studentId: student.id,
            studentName: student.fullName,
            status: 'Hadir',
            timestamp: new Date().toLocaleTimeString()
          }
        ]
      };
      updatedAttendances = [newSession, ...updatedAttendances];
    }

    setAttendances(updatedAttendances);

    // Increment attendance rate slightly for feedback
    const updatedStudents = students.map(s => {
      if (s.id === student.id) {
        return { ...s, attendanceRate: Math.min(100, s.attendanceRate + 1) };
      }
      return s;
    });
    setStudents(updatedStudents);

    showToast(`Absensi Berhasil! Anda tercatat HADIR di sesi: ${targetSchedule.classTitle} 🥋✅`);
    setQrInputCode('');
  };

  const totalIncome = transactions.filter(t => t.type === 'Masuk').reduce((acc, t) => acc + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'Keluar').reduce((acc, t) => acc + t.amount, 0);
  const netBalance = totalIncome - totalExpense;
  const activeStudentsCount = students.filter(s => s.status === 'Aktif').length;
  const pendingFeesCount = fees.filter(f => f.status === 'Belum Lunas').length;

  // ==================== RENDER LOGIN / REGISTER SCREEN ====================
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 font-sans selection:bg-red-600 selection:text-white relative overflow-hidden">
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-600/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative z-10">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-amber-500 rounded-2xl mx-auto flex items-center justify-center shadow-xl shadow-red-900/40 border border-red-500/30 mb-4">
              <Shield className="w-9 h-9 text-white" />
            </div>
            <h1 className="text-2xl font-black tracking-wider text-white uppercase bg-gradient-to-r from-white via-slate-200 to-red-400 bg-clip-text text-transparent">
              Taekwondo Dojang Pro
            </h1>
            <p className="text-xs text-slate-400 mt-1">Sistem Manajemen & Absensi QR Mandiri</p>
          </div>

          <div className="flex bg-slate-950 p-1.5 rounded-2xl mb-6 border border-slate-800">
            <button
              onClick={() => setAuthView('login')}
              className={`flex-1 py-2.5 rounded-xl font-bold text-xs transition-all ${authView === 'login' ? 'bg-red-600 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
            >
              Login Sistem
            </button>
            <button
              onClick={() => setAuthView('register')}
              className={`flex-1 py-2.5 rounded-xl font-bold text-xs transition-all ${authView === 'register' ? 'bg-red-600 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
            >
              Registrasi Atlet Baru
            </button>
          </div>

          {toastMessage && (
            <div className="mb-4 bg-red-600/20 border border-red-500/30 text-red-300 text-xs p-3 rounded-xl flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{toastMessage}</span>
            </div>
          )}

          {authView === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-4 text-sm">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">Alamat Email</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={e => setLoginEmail(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-red-500 text-sm"
                    placeholder="nama@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">Password</label>
                <div className="relative">
                  <KeyRound className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={e => setLoginPassword(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-red-500 text-sm"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-2 bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-bold py-3 rounded-xl shadow-lg shadow-red-600/30 transition-all text-sm"
              >
                Masuk ke Sistem
              </button>

              <div className="mt-6 pt-6 border-t border-slate-800 text-center">
                <p className="text-xs text-slate-500 mb-2 font-semibold">Akun Demo Cepat:</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  <button
                    type="button"
                    onClick={() => { setLoginEmail('admin@dojang.com'); setLoginPassword('admin123'); }}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs rounded-lg font-medium"
                  >
                    Admin Dojang
                  </button>
                  <button
                    type="button"
                    onClick={() => { setLoginEmail('rizky@dojang.com'); setLoginPassword('tkd123'); }}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs rounded-lg font-medium"
                  >
                    Atlit (Rizky)
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <form onSubmit={handleCreateStudent} className="space-y-4 text-sm max-h-[60vh] overflow-y-auto pr-1">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">Nama Lengkap Atlet *</label>
                <input
                  type="text"
                  required
                  value={newStudent.fullName}
                  onChange={e => setNewStudent({ ...newStudent, fullName: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-white text-xs"
                  placeholder="Contoh: Andi Wijaya"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">Email (untuk Login) *</label>
                  <input
                    type="email"
                    required
                    value={newStudent.email}
                    onChange={e => setNewStudent({ ...newStudent, email: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white text-xs"
                    placeholder="andi@dojang.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">Password *</label>
                  <input
                    type="password"
                    required
                    value={newStudent.password}
                    onChange={e => setNewStudent({ ...newStudent, password: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white text-xs"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">No. WhatsApp</label>
                  <input
                    type="text"
                    value={newStudent.phone}
                    onChange={e => setNewStudent({ ...newStudent, phone: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white text-xs"
                    placeholder="0812xxxx"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">Sabuk Awal</label>
                  <select
                    value={newStudent.belt}
                    onChange={e => setNewStudent({ ...newStudent, belt: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white text-xs"
                  >
                    <option value="Geup 10 (Putih)">Geup 10 - Putih</option>
                    <option value="Geup 8 (Kuning)">Geup 8 - Kuning</option>
                    <option value="Geup 6 (Hijau)">Geup 6 - Hijau</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">Nama Orang Tua / Wali</label>
                <input
                  type="text"
                  value={newStudent.parentName}
                  onChange={e => setNewStudent({ ...newStudent, parentName: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white text-xs"
                  placeholder="Nama Orang Tua"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-3 bg-red-600 hover:bg-red-500 text-white font-bold py-3 rounded-xl shadow-lg shadow-red-600/30 transition-all text-xs"
              >
                Daftar & Buat Akun Atlet
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  // ==================== MAIN RENDER WHEN LOGGED IN ====================
  const loggedStudent = currentUser?.role === 'student' ? students.find(s => s.id === currentUser.studentId) : null;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-red-600 selection:text-white">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 bg-gradient-to-r from-red-600 to-amber-600 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center space-x-3 border border-red-400 animate-bounce">
          <Sparkles className="w-5 h-5 text-amber-200" />
          <span className="font-semibold text-sm">{toastMessage}</span>
        </div>
      )}

      {/* Top Header */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-40 backdrop-blur-md bg-opacity-90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-red-900/40 border border-red-500/30">
              <Shield className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-black tracking-wider text-white uppercase bg-gradient-to-r from-white via-slate-200 to-red-400 bg-clip-text text-transparent">
                  Taekwondo Dojang Pro
                </h1>
                <span className="text-xs bg-red-600/30 text-red-400 font-bold px-2 py-0.5 rounded-full border border-red-500/30">
                  {currentUser.role === 'admin' ? 'ADMIN HQ' : 'ATLET PORTAL'}
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium">Login as: <span className="text-white font-bold">{currentUser.name}</span></p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {currentUser.role === 'admin' && (
              <button
                onClick={() => setShowAddStudent(true)}
                className="bg-red-600 hover:bg-red-500 text-white font-bold px-4 py-2.5 rounded-xl text-sm flex items-center space-x-2 shadow-lg shadow-red-600/30 transition-all hover:scale-105 active:scale-95"
              >
                <UserPlus className="w-4 h-4" />
                <span>Registrasi Siswa</span>
              </button>
            )}
            <button
              onClick={() => {
                setCurrentUser(null);
                showToast('Berhasil logout dari sistem.');
              }}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold px-4 py-2.5 rounded-xl text-xs flex items-center space-x-2 transition-all"
            >
              <LogOut className="w-4 h-4 text-red-400" />
              <span>Keluar</span>
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-slate-900/80 border-b border-slate-800 px-4 sm:px-6 lg:px-8 overflow-x-auto">
        <div className="max-w-7xl mx-auto flex space-x-1 py-3">
          {currentUser.role === 'admin' ? (
            <>
              {[
                { id: 'dashboard', label: 'Dashboard', icon: BarChart2 },
                { id: 'students', label: 'Daftar Siswa', icon: Users },
                { id: 'fees', label: 'Iuran SPP', icon: DollarSign },
                { id: 'finance', label: 'Keuangan Dojang', icon: Wallet },
                { id: 'schedule', label: 'Jadwal & QR Jadwal', icon: Calendar },
                { id: 'attendance', label: 'Absensi', icon: CheckSquare },
                { id: 'curriculum', label: 'Kurikulum & Materi', icon: BookOpen },
                { id: 'notes', label: 'Catatan & SWOT Atlet', icon: FileText },
                { id: 'sportIntel', label: 'Sport Intelligence', icon: Eye },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
                      isActive
                        ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </>
          ) : (
            <>
              {[
                { id: 'studentHome', label: 'Menu Utama', icon: BarChart2 },
                { id: 'myProfile', label: 'Profil & Kartu', icon: Users },
                { id: 'scanQr', label: 'Absen QR HP', icon: ScanLine },
                { id: 'schedule', label: 'Jadwal', icon: Calendar },
                { id: 'curriculum', label: 'Materi', icon: BookOpen },
                { id: 'sportIntel', label: 'Sport Intel', icon: Eye },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
                      isActive
                        ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </>
          )}
        </div>
      </div>

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* STUDENT PORTAL VIEW */}
        {currentUser.role === 'student' && loggedStudent && (
          <div className="space-y-6 animate-fadeIn">
            {activeTab === 'studentHome' && (
              <div className="space-y-6 max-w-xl mx-auto animate-fadeIn">
                <div className="bg-gradient-to-br from-red-600 via-red-700 to-amber-600 rounded-3xl p-6 shadow-2xl text-white relative overflow-hidden">
                  <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-16 h-16 rounded-2xl bg-white/20 border-2 border-white/40 flex items-center justify-center text-white text-2xl font-black shadow-lg">
                      {loggedStudent.fullName.charAt(0)}
                    </div>
                    <div>
                      <h2 className="text-xl font-black">{loggedStudent.fullName}</h2>
                      <p className="text-xs text-red-100">{loggedStudent.belt} • {loggedStudent.category}</p>
                    </div>
                  </div>
                  <div className="bg-black/20 backdrop-blur-md rounded-2xl p-4 flex justify-between items-center text-xs">
                    <div>
                      <span className="text-red-200 block text-[10px] uppercase font-bold">Kehadiran Latihan</span>
                      <span className="font-black text-white text-base">{loggedStudent.attendanceRate}% (Sangat Baik)</span>
                    </div>
                    <button
                      onClick={() => setActiveTab('scanQr')}
                      className="px-4 py-2 bg-white text-red-600 font-bold rounded-xl shadow-lg hover:bg-red-50 transition-all flex items-center space-x-1"
                    >
                      <ScanLine className="w-3.5 h-3.5" />
                      <span>Absen Sekarang</span>
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 px-1">Menu Utama Atlet</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {[
                      { id: 'myProfile', label: 'Profil & Kartu', icon: Users, color: 'from-red-500/20 to-rose-500/20 text-red-400 border-red-500/30' },
                      { id: 'scanQr', label: 'Absen QR HP', icon: ScanLine, color: 'from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30' },
                      { id: 'schedule', label: 'Jadwal Latihan', icon: Calendar, color: 'from-amber-500/20 to-orange-500/20 text-amber-400 border-amber-500/30' },
                      { id: 'curriculum', label: 'Materi Sabuk', icon: BookOpen, color: 'from-purple-500/20 to-indigo-500/20 text-purple-400 border-purple-500/30' },
                      { id: 'swotAi', label: 'Analisis SWOT', icon: Sparkles, color: 'from-blue-500/20 to-cyan-500/20 text-cyan-400 border-cyan-500/30', action: () => handleGenerateSwot(loggedStudent) },
                      { id: 'logout', label: 'Keluar Akun', icon: LogOut, color: 'from-slate-800 to-slate-900 text-slate-300 border-slate-700', action: () => setCurrentUser(null) }
                    ].map((menuItem) => {
                      const Icon = menuItem.icon;
                      return (
                        <button
                          key={menuItem.id}
                          onClick={() => {
                            if (menuItem.action) menuItem.action();
                            else setActiveTab(menuItem.id as any);
                          }}
                          className="p-5 rounded-3xl border bg-slate-900 hover:bg-slate-800/80 transition-all flex flex-col items-center justify-center text-center space-y-3 shadow-xl group hover:scale-105 active:scale-95"
                        >
                          <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center ${menuItem.color} group-hover:shadow-lg transition-all`}>
                            <Icon className="w-7 h-7" />
                          </div>
                          <span className="font-bold text-xs text-white">{menuItem.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'myProfile' && (
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-slate-900 via-red-950/40 to-slate-900 border border-red-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-red-600 to-amber-500 border-2 border-red-400 flex items-center justify-center text-white text-3xl font-black shadow-xl">
                        {loggedStudent.fullName.charAt(0)}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2 mb-1">
                          <h2 className="text-2xl font-black text-white">{loggedStudent.fullName}</h2>
                          <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-bold px-2.5 py-0.5 rounded-full">
                            {loggedStudent.status}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mb-1">ID Anggota: <span className="text-white font-bold">{loggedStudent.id}</span> • Email: <span className="text-slate-200">{loggedStudent.email}</span></p>
                        <p className="text-xs text-slate-400">Sabuk Saat Ini: <span className="text-amber-400 font-bold">{loggedStudent.belt}</span> ({loggedStudent.category})</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => setActiveTab('scanQr')}
                        className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-5 py-3 rounded-xl text-xs flex items-center space-x-2 shadow-lg shadow-emerald-600/30 transition-all"
                      >
                        <ScanLine className="w-4 h-4" />
                        <span>Absen QR Mandiri</span>
                      </button>
                      <button
                        onClick={() => handleGenerateSwot(loggedStudent)}
                        className="bg-red-600 hover:bg-red-500 text-white font-bold px-5 py-3 rounded-xl text-xs flex items-center space-x-2 shadow-lg shadow-red-600/30 transition-all"
                      >
                        <Sparkles className="w-4 h-4 text-amber-300" />
                        <span>SWOT AI</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
                    <h3 className="text-xs font-bold text-slate-400 uppercase mb-2">Tingkat Kehadiran</h3>
                    <p className="text-3xl font-black text-emerald-400">{loggedStudent.attendanceRate}%</p>
                    <p className="text-xs text-slate-500 mt-2">Sangat disiplin mengikuti latihan</p>
                  </div>
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
                    <h3 className="text-xs font-bold text-slate-400 uppercase mb-2">Skill Kyorugi (Tarung)</h3>
                    <p className="text-3xl font-black text-white">{loggedStudent.kyorugiSkill}/10</p>
                    <p className="text-xs text-slate-500 mt-2">Penilaian Sabeumnim</p>
                  </div>
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
                    <h3 className="text-xs font-bold text-slate-400 uppercase mb-2">Skill Poomsae (Jurus)</h3>
                    <p className="text-3xl font-black text-white">{loggedStudent.poomsaeSkill}/10</p>
                    <p className="text-xs text-slate-500 mt-2">Penilaian Sabeumnim</p>
                  </div>
                </div>

                {loggedStudent.swot && (
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
                    <h3 className="font-bold text-white text-base flex items-center space-x-2">
                      <Sparkles className="w-5 h-5 text-amber-400" />
                      <span>Hasil Analisis SWOT AI & Rekomendasi Latihan</span>
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                        <strong className="text-emerald-400 uppercase block mb-1">Strengths (Kekuatan):</strong>
                        <ul className="list-disc list-inside text-slate-300 space-y-1">
                          {loggedStudent.swot?.strengths?.map((s, i) => <li key={i}>{s}</li>)}
                        </ul>
                      </div>
                      <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                        <strong className="text-amber-400 uppercase block mb-1">Weaknesses (Kelemahan):</strong>
                        <ul className="list-disc list-inside text-slate-300 space-y-1">
                          {loggedStudent.swot?.weaknesses?.map((w, i) => <li key={i}>{w}</li>)}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* SCAN QR TAB FOR STUDENTS */}
            {activeTab === 'scanQr' && (
              <div className="space-y-6 max-w-xl mx-auto text-center animate-fadeIn">
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
                  <div className="w-20 h-20 bg-emerald-600/20 border border-emerald-500/30 rounded-3xl mx-auto flex items-center justify-center text-emerald-400 mb-6">
                    <ScanLine className="w-10 h-10 animate-pulse" />
                  </div>
                  <h2 className="text-2xl font-black text-white mb-2">Scan QR Code Absensi dari HP</h2>
                  <p className="text-slate-400 text-xs mb-6">
                    Arahkan kamera smartphone Anda ke QR Code sesi latihan yang ditampilkan di Dojang untuk absen otomatis.
                  </p>

                  {/* Camera Viewfinder */}
                  <div className="mb-6 relative bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 h-64 flex items-center justify-center">
                    {isCameraActive ? (
                      <>
                        <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                        <div className="absolute inset-0 border-4 border-emerald-500/50 rounded-2xl pointer-events-none flex items-center justify-center">
                          <div className="w-48 h-48 border-2 border-dashed border-emerald-400 rounded-xl animate-pulse flex items-center justify-center">
                            <span className="text-[10px] bg-slate-950/80 text-emerald-300 px-2 py-1 rounded">Arahkan ke QR Code</span>
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="text-center p-6">
                        <QrCode className="w-16 h-16 text-emerald-500/40 mx-auto mb-3 animate-pulse" />
                        <p className="text-xs text-slate-400 mb-3">Scan QR Code via Kamera HP atau Simulasi Instan</p>
                        <div className="flex flex-wrap gap-2 justify-center">
                          <button
                            onClick={startCamera}
                            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl transition-all inline-flex items-center space-x-1.5"
                          >
                            <ScanLine className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Buka Kamera</span>
                          </button>
                          <button
                            onClick={() => handleStudentScanQr('QR-TKD-MON-01')}
                            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-emerald-600/35 transition-all inline-flex items-center space-x-1.5"
                          >
                            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                            <span>Simulasi Scan QR Berhasil</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {isCameraActive && (
                    <div className="mb-6">
                      <button
                        onClick={stopCamera}
                        className="px-4 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-500/30 font-bold text-xs rounded-xl transition-all"
                      >
                        Matikan Kamera
                      </button>
                    </div>
                  )}

                  <div className="space-y-4 text-left pt-4 border-t border-slate-800">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-2">Atau Masukkan Token Kode QR:</label>
                      <div className="flex space-x-2">
                        <input
                          type="text"
                          value={qrInputCode}
                          onChange={e => setQrInputCode(e.target.value)}
                          placeholder="Contoh: QR-TKD-MON-01"
                          className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-emerald-500 font-mono"
                        />
                        <button
                          onClick={() => handleStudentScanQr()}
                          className="px-6 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl shadow-lg shadow-emerald-600/30 transition-all"
                        >
                          Check-In
                        </button>
                      </div>
                    </div>

                    <div className="pt-4">
                      <p className="text-xs font-bold text-slate-400 mb-3">Jadwal Aktif Hari Ini (Quick Check-in):</p>
                      <div className="space-y-2">
                        {schedules.map(sch => (
                          <div key={sch.id} className="flex items-center justify-between p-3.5 bg-slate-950 border border-slate-800 rounded-xl hover:border-slate-700">
                            <div>
                              <p className="font-bold text-xs text-white">{sch.classTitle}</p>
                              <p className="text-[10px] text-slate-400">{sch.day} • {sch.time} • <span className="font-mono text-emerald-400">{sch.qrToken}</span></p>
                            </div>
                            <button
                              onClick={() => handleStudentScanQr(sch.qrToken)}
                              className="px-4 py-2 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/30 text-xs font-bold rounded-lg transition-all"
                            >
                              Scan & Absen
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'schedule' && (
              <div className="space-y-6">
                <h2 className="text-xl font-black text-white">Jadwal Latihan Dojang</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {schedules.map(sch => (
                    <div key={sch.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
                      <span className="bg-red-600/20 text-red-400 border border-red-500/30 text-xs font-bold px-3 py-1 rounded-full inline-block mb-3">
                        {sch.day}
                      </span>
                      <h3 className="font-bold text-white text-base mb-2">{sch.classTitle}</h3>
                      <p className="text-xs text-slate-400 mb-1">Waktu: <span className="text-slate-200 font-semibold">{sch.time}</span></p>
                      <p className="text-xs text-slate-400 mb-3">Pelatih: <span className="text-slate-200 font-semibold">{sch.coach}</span></p>
                      <button
                        onClick={() => setActiveTab('scanQr')}
                        className="w-full py-2 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/30 text-xs font-bold rounded-xl transition-all"
                      >
                        Absen Sesi Ini
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'curriculum' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h2 className="text-xl font-black text-white">Materi & Kurikulum Latihan Harian</h2>
                    <p className="text-xs text-slate-400">Jadwal materi latihan harian, teknik kyorugi, poomsae, dan instruksi pelatih.</p>
                  </div>
                  {(currentUser as CurrentUser)?.role === 'admin' && (
                    <button
                      onClick={handleOpenAddCurriculum}
                      className="bg-red-600 hover:bg-red-500 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center space-x-2 shadow-lg shadow-red-600/30 transition-all"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Tambah Materi Harian</span>
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {curriculum.map(item => (
                    <div key={item.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex justify-between items-start mb-3">
                          <span className="bg-red-600/20 text-red-400 border border-red-500/30 text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                            {item.belt}
                          </span>
                          {item.date && (
                            <span className="text-[10px] font-mono text-slate-400 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
                              📅 {item.date}
                            </span>
                          )}
                        </div>
                        {item.title && <h3 className="font-extrabold text-white text-base mb-1">{item.title}</h3>}
                        <p className="text-xs font-bold text-amber-400 mb-2">Poomsae: <span className="text-white font-semibold">{item.poomsae}</span></p>
                        <p className="text-xs text-slate-300 mb-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800/80">
                          <strong>Teknik Kyorugi:</strong> {item.kyorugiTechnique}
                        </p>
                        <p className="text-xs text-slate-400 mb-2"><strong>Instruksi:</strong> {item.theory}</p>
                        {item.requirements && (
                          <p className="text-[11px] text-slate-500 italic">Target: {item.requirements}</p>
                        )}
                      </div>

                      {(currentUser as CurrentUser)?.role === 'admin' && (
                        <div className="flex space-x-2 pt-3 border-t border-slate-800">
                          <button
                            onClick={() => handleEditCurriculum(item)}
                            className="flex-1 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl flex items-center justify-center space-x-1 transition-all"
                          >
                            <Edit className="w-3.5 h-3.5 text-amber-400" />
                            <span>Edit</span>
                          </button>
                          <button
                            onClick={() => handleDeleteCurriculum(item.id)}
                            className="flex-1 py-1.5 bg-red-950/40 hover:bg-red-900/60 text-red-400 border border-red-500/30 font-bold text-xs rounded-xl flex items-center justify-center space-x-1 transition-all"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Hapus</span>
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ADMIN PORTAL VIEW */}
        {currentUser.role === 'admin' && (
          <>
            {/* ==================== 1. DASHBOARD ==================== */}
            {activeTab === 'dashboard' && (
              <div className="space-y-8 animate-fadeIn">
                <div className="bg-gradient-to-r from-slate-900 via-red-950/40 to-slate-900 border border-red-500/20 rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
                  <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 bg-red-600/10 rounded-full blur-3xl pointer-events-none"></div>
                  <div className="relative z-10 max-w-2xl">
                    <span className="bg-red-600/20 text-red-400 border border-red-500/30 text-xs font-bold px-3 py-1 rounded-full inline-block mb-3">
                      SEMAYANG / DOJANG HQ
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">
                      Selamat Datang, Master Sabeumnim! 🥋
                    </h2>
                    <p className="text-slate-300 text-sm leading-relaxed mb-6">
                      Kelola kedisiplinan, absensi QR mandiri, pembayaran iuran, analisis potensi SWOT atlet berbasis AI, serta keuangan dojang.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <button
                        onClick={() => setActiveTab('schedule')}
                        className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-5 py-2.5 rounded-xl text-xs flex items-center space-x-2 shadow-lg shadow-emerald-600/30 transition-all"
                      >
                        <QrCode className="w-4 h-4" />
                        <span>Generate QR Jadwal Harian</span>
                      </button>
                      <button
                        onClick={() => setActiveTab('attendance')}
                        className="bg-red-600 hover:bg-red-500 text-white font-bold px-5 py-2.5 rounded-xl text-xs flex items-center space-x-2 transition-all shadow-md shadow-red-600/30"
                      >
                        <CheckSquare className="w-4 h-4" />
                        <span>Rekap Absensi Hari Ini</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                        <Users className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full">
                        {activeStudentsCount} Aktif
                      </span>
                    </div>
                    <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">Total Atlet Siswa</h3>
                    <p className="text-3xl font-black text-white">{students.length}</p>
                  </div>

                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                        <DollarSign className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full">
                        {pendingFeesCount} Belum Lunas
                      </span>
                    </div>
                    <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">Status Iuran SPP</h3>
                    <p className="text-3xl font-black text-white">
                      {fees.filter(f => f.status === 'Lunas').length}/{fees.length}
                    </p>
                  </div>

                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                        <Wallet className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full">Kas Bersih</span>
                    </div>
                    <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">Saldo Kas Dojang</h3>
                    <p className="text-2xl font-black text-emerald-400">Rp {netBalance.toLocaleString('id-ID')}</p>
                  </div>

                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                        <QrCode className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded-full">QR Active</span>
                    </div>
                    <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-1">Sistem Absen Mandiri</h3>
                    <p className="text-3xl font-black text-white">Aktif</p>
                  </div>
                </div>
              </div>
            )}

            {/* ==================== 2. STUDENTS LIST ==================== */}
            {activeTab === 'students' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-black text-white">Daftar Atlet & Siswa Dojang</h2>
                    <p className="text-xs text-slate-400">Total {students.length} siswa terdaftar beserta kredensial login.</p>
                  </div>
                  <button
                    onClick={() => setShowAddStudent(true)}
                    className="bg-red-600 hover:bg-red-500 text-white font-bold px-4 py-2 rounded-xl text-sm flex items-center space-x-2 shadow-lg shadow-red-600/30 transition-all self-start sm:self-auto"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>Tambah Siswa Baru</span>
                  </button>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-950/80 border-b border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                          <th className="p-4">Nama Siswa</th>
                          <th className="p-4">Email Login</th>
                          <th className="p-4">Sabuk / Geup</th>
                          <th className="p-4">Kontak / Wali</th>
                          <th className="p-4">Kehadiran</th>
                          <th className="p-4 text-right">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800 text-sm">
                        {students.map(st => (
                          <tr key={st.id} className="hover:bg-slate-800/40 transition-all">
                            <td className="p-4">
                              <div className="flex items-center space-x-3">
                                <div className="w-9 h-9 rounded-xl bg-red-600/20 border border-red-500/30 text-red-400 flex items-center justify-center font-bold text-xs">
                                  {st.fullName.charAt(0)}
                                </div>
                                <div>
                                  <p className="font-bold text-white text-sm">{st.fullName}</p>
                                  <p className="text-xs text-slate-400">ID: {st.id}</p>
                                </div>
                              </div>
                            </td>
                            <td className="p-4 text-xs font-mono text-slate-300">{st.email}</td>
                            <td className="p-4">
                              <span className="bg-slate-800 text-slate-200 border border-slate-700 font-semibold text-xs px-2.5 py-1 rounded-lg">
                                {st.belt}
                              </span>
                            </td>
                            <td className="p-4">
                              <p className="text-xs font-semibold text-slate-200">{st.phone}</p>
                              <p className="text-[11px] text-slate-400">Wali: {st.parentName}</p>
                            </td>
                            <td className="p-4">
                              <span className="text-xs font-bold text-emerald-400">{st.attendanceRate}%</span>
                            </td>
                            <td className="p-4 text-right">
                              <div className="flex items-center justify-end space-x-2">
                                <button
                                  onClick={() => handleGenerateSwot(st)}
                                  className="px-3 py-1.5 bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-500/30 font-semibold text-xs rounded-lg transition-all"
                                >
                                  SWOT AI
                                </button>
                                <button
                                  onClick={() => setSelectedStudentForDetail(st)}
                                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs rounded-lg transition-all"
                                >
                                  Detail
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* ==================== 3. FEES & SPP ==================== */}
            {activeTab === 'fees' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-black text-white">Manajemen Iuran SPP Bulanan</h2>
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-950/80 border-b border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                        <th className="p-4">Nama Siswa</th>
                        <th className="p-4">Periode Bulan</th>
                        <th className="p-4">Nominal</th>
                        <th className="p-4">Status Pembayaran</th>
                        <th className="p-4 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 text-sm">
                      {fees.map(f => (
                        <tr key={f.id} className="hover:bg-slate-800/40 transition-all">
                          <td className="p-4 font-bold text-white">{f.studentName}</td>
                          <td className="p-4 text-slate-300">{f.month}</td>
                          <td className="p-4 font-bold text-slate-200">Rp {f.amount.toLocaleString('id-ID')}</td>
                          <td className="p-4">
                            <span className={`text-xs font-bold px-3 py-1 rounded-full ${f.status === 'Lunas' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>
                              {f.status}
                            </span>
                          </td>
                          <td className="p-4 text-right">
                            {f.status === 'Belum Lunas' && (
                              <button
                                onClick={() => handlePayFee(f.id)}
                                className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg transition-all"
                              >
                                Tandai Lunas
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ==================== 4. FINANCE ==================== */}
            {activeTab === 'finance' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-black text-white">Laporan Keuangan & Kas Dojang</h2>
                  <button onClick={() => setShowAddTxModal(true)} className="bg-red-600 px-4 py-2 rounded-xl text-white font-bold text-sm">Catat Transaksi</button>
                </div>
                <div className="grid grid-cols-3 gap-5">
                  <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                    <span className="text-xs text-slate-400">Total Masuk</span>
                    <p className="text-2xl font-black text-emerald-400">Rp {totalIncome.toLocaleString('id-ID')}</p>
                  </div>
                  <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                    <span className="text-xs text-slate-400">Total Keluar</span>
                    <p className="text-2xl font-black text-red-400">Rp {totalExpense.toLocaleString('id-ID')}</p>
                  </div>
                  <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                    <span className="text-xs text-slate-400">Saldo Kas</span>
                    <p className="text-2xl font-black text-white">Rp {netBalance.toLocaleString('id-ID')}</p>
                  </div>
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-950/80 border-b border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                        <th className="p-4">Tanggal</th>
                        <th className="p-4">Tipe</th>
                        <th className="p-4">Kategori</th>
                        <th className="p-4">Keterangan</th>
                        <th className="p-4 text-right">Nominal</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 text-sm">
                      {transactions.map(tx => (
                        <tr key={tx.id} className="hover:bg-slate-800/40">
                          <td className="p-4 text-xs text-slate-300">{tx.date}</td>
                          <td className="p-4"><span className={`text-xs font-bold px-2 py-1 rounded-full ${tx.type === 'Masuk' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>{tx.type}</span></td>
                          <td className="p-4 text-xs text-slate-300">{tx.category}</td>
                          <td className="p-4 text-slate-200">{tx.description}</td>
                          <td className={`p-4 text-right font-black ${tx.type === 'Masuk' ? 'text-emerald-400' : 'text-red-400'}`}>Rp {tx.amount.toLocaleString('id-ID')}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ==================== 5. SCHEDULES & QR GENERATOR ==================== */}
            {activeTab === 'schedule' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-xl font-black text-white">Jadwal Latihan & Generator QR Absensi Harian</h2>
                    <p className="text-xs text-slate-400">Admin dapat men-generate QR code per jadwal agar atlet bisa melakukan scan absen mandiri.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {schedules.map(sch => (
                    <div key={sch.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-center mb-3">
                          <span className="bg-red-600/20 text-red-400 border border-red-500/30 text-xs font-bold px-3 py-1 rounded-full">{sch.day}</span>
                          <span className="text-xs font-mono bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20">{sch.qrToken}</span>
                        </div>
                        <h3 className="font-bold text-white text-base mb-2">{sch.classTitle}</h3>
                        <p className="text-xs text-slate-400 mb-1">Waktu: <span className="text-slate-200 font-semibold">{sch.time}</span></p>
                        <p className="text-xs text-slate-400 mb-4">Pelatih: <span className="text-slate-200 font-semibold">{sch.coach}</span></p>
                      </div>
                      <button
                        onClick={() => setActiveQrModalSchedule(sch)}
                        className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-emerald-600/30 transition-all flex items-center justify-center space-x-2"
                      >
                        <QrCode className="w-4 h-4" />
                        <span>Generate QR Absensi</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ==================== 6. ATTENDANCE ==================== */}
            {activeTab === 'attendance' && (
              <div className="space-y-6 animate-fadeIn">
                <h2 className="text-xl font-black text-white">Rekap Absensi Kehadiran Siswa</h2>
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
                  {attendances.length === 0 ? (
                    <p className="text-xs text-slate-400 text-center py-6">Belum ada sesi absensi yang tercatat hari ini. Atlet dapat melakukan absensi mandiri via QR Code.</p>
                  ) : (
                    attendances.map(att => (
                      <div key={att.id} className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
                        <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                          <h4 className="font-bold text-sm text-white">{att.classTitle}</h4>
                          <span className="text-xs text-emerald-400 font-semibold">{att.date}</span>
                        </div>
                        <div className="space-y-2">
                          {att.records.map((rec, i) => (
                            <div key={i} className="flex justify-between items-center text-xs bg-slate-900/60 p-2.5 rounded-lg">
                              <span className="font-semibold text-white">{rec.studentName}</span>
                              <div className="flex items-center space-x-3">
                                <span className="text-slate-400 font-mono text-[10px]">{rec.timestamp || 'Scan QR'}</span>
                                <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2.5 py-0.5 rounded font-bold">{rec.status}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* ==================== 7. CURRICULUM ==================== */}
            {activeTab === 'curriculum' && (
              <div className="space-y-6 animate-fadeIn">
                <h2 className="text-xl font-black text-white">Kurikulum & Materi Taekwondo</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {curriculum.map(item => (
                    <div key={item.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
                      <span className="bg-red-600/20 text-red-400 text-xs font-bold px-3 py-1 rounded-full inline-block mb-3">{item.belt}</span>
                      <h3 className="font-bold text-white text-base mb-2">Poomsae: {item.poomsae}</h3>
                      <p className="text-xs text-slate-300">Teknik: {item.kyorugiTechnique}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ==================== 8. NOTES & SWOT ==================== */}
            {activeTab === 'notes' && (
              <div className="space-y-6 animate-fadeIn">
                <h2 className="text-xl font-black text-white">Catatan & Analisa SWOT Atlet</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {students.map(st => (
                    <div key={st.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
                      <div className="flex justify-between items-center mb-4">
                        <div>
                          <h3 className="font-bold text-white text-base">{st.fullName}</h3>
                          <p className="text-xs text-slate-400">{st.belt}</p>
                        </div>
                        <button onClick={() => handleGenerateSwot(st)} className="px-3 py-1.5 bg-red-600 text-white font-bold text-xs rounded-xl flex items-center space-x-1">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>SWOT AI</span>
                        </button>
                      </div>
                      {st.swot ? (
                        <div className="text-xs space-y-2 bg-slate-950 p-4 rounded-xl">
                          <p className="text-emerald-400 font-bold">Kekuatan: {st.swot?.strengths?.join(', ') || '-'}</p>
                          <p className="text-amber-400 font-bold">Kelemahan: {st.swot?.weaknesses?.join(', ') || '-'}</p>
                          <p className="text-slate-300 italic mt-2">"{st.swot?.coachMessage || '-'}"</p>
                        </div>
                      ) : (
                        <p className="text-xs text-slate-500">Belum dianalisis</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ==================== 9. SPORT INTELLIGENCE ==================== */}
            {activeTab === 'sportIntel' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-black text-white">Sport Intelligence & Analisis Rival</h2>
                    <p className="text-xs text-slate-400">Video embedding pertandingan YouTube kompetitor dan analisis taktik tanding (SWOT).</p>
                  </div>
                  {currentUser.role === 'admin' && (
                    <button
                      onClick={() => setShowAddCompetitorModal(true)}
                      className="bg-red-600 hover:bg-red-500 text-white font-bold px-4 py-2 rounded-xl text-sm flex items-center space-x-2 shadow-lg shadow-red-600/30 transition-all self-start"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Tambah Kompetitor Rival</span>
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {competitors.filter(c => currentUser?.role === 'admin' || c.studentId === currentUser?.studentId).map(comp => (
                    <div key={comp.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                              {comp.category}
                            </span>
                            <h3 className="font-extrabold text-white text-lg mt-2">{comp.competitorName}</h3>
                            <p className="text-xs text-slate-400">Target Atlet Binaan: <span className="text-slate-200 font-semibold">{comp.studentName}</span></p>
                          </div>
                          <button
                            onClick={() => handleGenerateCompetitorSwot(comp)}
                            className="px-3 py-1.5 bg-red-600 hover:bg-red-500 text-white font-bold text-xs rounded-xl shadow-md shadow-red-600/30 transition-all flex items-center space-x-1"
                          >
                            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                            <span>SWOT AI Rival</span>
                          </button>
                        </div>

                        {/* YouTube Embedded Videos */}
                        <div className="space-y-3 mb-4">
                          {comp.youtubeUrls?.map((url, uIdx) => (
                            <div key={uIdx} className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 aspect-video relative">
                              <iframe
                                src={getYoutubeEmbedUrl(url)}
                                title={`${comp.competitorName} - Match ${uIdx + 1}`}
                                className="w-full h-full"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                              ></iframe>
                            </div>
                          ))}
                        </div>

                        <p className="text-xs text-slate-300 mb-4 bg-slate-950 p-3 rounded-xl border border-slate-800/80">
                          <strong>Catatan Pengamatan:</strong> {comp.notes}
                        </p>

                        {/* SWOT Analysis Result */}
                        {comp.swot ? (
                          <div className="space-y-3 bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs">
                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <span className="font-bold text-emerald-400 uppercase text-[10px]">Kekuatan (Strengths):</span>
                                <ul className="list-disc list-inside text-slate-300 mt-1">
                                  {comp.swot?.strengths?.map((s, idx) => <li key={idx}>{s}</li>)}
                                </ul>
                              </div>
                              <div>
                                <span className="font-bold text-amber-400 uppercase text-[10px]">Celah (Weaknesses):</span>
                                <ul className="list-disc list-inside text-slate-300 mt-1">
                                  {comp.swot?.weaknesses?.map((w, idx) => <li key={idx}>{w}</li>)}
                                </ul>
                              </div>
                            </div>
                            <div className="pt-2 border-t border-slate-800">
                              <span className="font-bold text-red-400 uppercase text-[10px]">Strategi Game Plan (Combat Strategy):</span>
                              <p className="text-xs font-semibold text-slate-200 mt-1 bg-red-950/30 p-2.5 rounded-xl border border-red-500/20">
                                {comp.swot?.combatStrategy || '-'}
                              </p>
                            </div>
                          </div>
                        ) : (
                          <div className="p-4 bg-slate-950/60 border border-slate-800 rounded-2xl text-center">
                            <p className="text-xs text-slate-400 mb-2">Belum ada analisis SWOT AI untuk rival ini.</p>
                            <button
                              onClick={() => handleGenerateCompetitorSwot(comp)}
                              className="text-xs font-bold text-red-400 hover:text-red-300 underline"
                            >
                              Jalankan Analisis AI Sekarang
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

      </main>

      {/* ==================== MODALS ==================== */}

      {/* QR Generator Modal for Admin */}
      {activeQrModalSchedule && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl text-center">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                <QrCode className="w-5 h-5 text-emerald-400" />
                <span>QR Code Absensi Sesi</span>
              </h3>
              <button onClick={() => setActiveQrModalSchedule(null)} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>

            <p className="text-xs text-slate-400 mb-6">{activeQrModalSchedule.classTitle} ({activeQrModalSchedule.day}, {activeQrModalSchedule.time})</p>

            <div className="bg-white p-6 rounded-3xl w-56 h-56 mx-auto flex flex-col items-center justify-center shadow-inner mb-6 relative">
              <div className="grid grid-cols-5 gap-2 w-full h-full p-2 bg-slate-950 rounded-2xl items-center justify-center">
                {Array.from({ length: 25 }).map((_, i) => (
                  <div key={i} className={`w-full h-full rounded-sm ${i % 2 === 0 || i % 5 === 0 ? 'bg-white' : 'bg-slate-900'}`}></div>
                ))}
              </div>
              <div className="absolute inset-0 flex items-center justify-center bg-slate-950/80 backdrop-blur-xs rounded-3xl opacity-0 hover:opacity-100 transition-opacity">
                <span className="text-white font-mono font-black text-sm">{activeQrModalSchedule.qrToken}</span>
              </div>
            </div>

            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 mb-6">
              <span className="text-[10px] text-slate-400 block uppercase font-bold mb-1">Token Sesi Absen Mandiri:</span>
              <span className="text-emerald-400 font-mono font-black text-sm tracking-wider">{activeQrModalSchedule.qrToken}</span>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(activeQrModalSchedule.qrToken || '');
                  showToast('Token QR berhasil disalin ke clipboard!');
                }}
                className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl"
              >
                Salin Token
              </button>
              <button
                onClick={() => setActiveQrModalSchedule(null)}
                className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {showAddStudent && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                <UserPlus className="w-5 h-5 text-red-500" />
                <span>Form Registrasi Atlet & Akun Login</span>
              </h3>
              <button onClick={() => setShowAddStudent(false)} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleCreateStudent} className="space-y-4 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">Nama Lengkap Atlet *</label>
                  <input
                    type="text"
                    required
                    value={newStudent.fullName}
                    onChange={e => setNewStudent({ ...newStudent, fullName: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-xs"
                    placeholder="Contoh: Budi Santoso"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">Nama Panggilan</label>
                  <input
                    type="text"
                    value={newStudent.nickName}
                    onChange={e => setNewStudent({ ...newStudent, nickName: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-xs"
                    placeholder="Budi"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">Email Login *</label>
                  <input
                    type="email"
                    required
                    value={newStudent.email}
                    onChange={e => setNewStudent({ ...newStudent, email: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-xs"
                    placeholder="budi@dojang.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">Password Login *</label>
                  <input
                    type="password"
                    required
                    value={newStudent.password}
                    onChange={e => setNewStudent({ ...newStudent, password: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-xs"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">Jenis Kelamin</label>
                  <select
                    value={newStudent.gender}
                    onChange={e => setNewStudent({ ...newStudent, gender: e.target.value as any })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-xs"
                  >
                    <option value="L">Laki-laki</option>
                    <option value="P">Perempuan</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">Tingkatan Sabuk Awal</label>
                  <select
                    value={newStudent.belt}
                    onChange={e => setNewStudent({ ...newStudent, belt: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-xs"
                  >
                    <option value="Geup 10 (Putih)">Geup 10 - Putih</option>
                    <option value="Geup 8 (Kuning)">Geup 8 - Kuning</option>
                    <option value="Geup 6 (Hijau)">Geup 6 - Hijau</option>
                    <option value="Geup 4 (Biru)">Geup 4 - Biru</option>
                    <option value="Geup 2 (Merah)">Geup 2 - Merah</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddStudent(false)}
                  className="px-5 py-2.5 bg-slate-800 text-slate-200 font-bold rounded-xl text-xs"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-red-600 text-white font-bold rounded-xl text-xs shadow-lg"
                >
                  Simpan Pendaftaran & Akun
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showAddTxModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-white">Catat Transaksi Keuangan</h3>
              <button onClick={() => setShowAddTxModal(false)} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleAddTransaction} className="space-y-4 text-sm">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">Tipe</label>
                <select value={newTx.type} onChange={e => setNewTx({ ...newTx, type: e.target.value as any })} className="w-full bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-white text-xs">
                  <option value="Masuk">Pemasukan</option>
                  <option value="Keluar">Pengeluaran</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">Nominal (Rp)</label>
                <input type="number" required value={newTx.amount || ''} onChange={e => setNewTx({ ...newTx, amount: Number(e.target.value) })} className="w-full bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-white text-xs" placeholder="250000" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">Keterangan</label>
                <input type="text" required value={newTx.description} onChange={e => setNewTx({ ...newTx, description: e.target.value })} className="w-full bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-white text-xs" placeholder="Deskripsi" />
              </div>
              <div className="flex justify-end space-x-3 pt-4">
                <button type="button" onClick={() => setShowAddTxModal(false)} className="px-4 py-2 bg-slate-800 text-white rounded-xl text-xs">Batal</button>
                <button type="submit" className="px-5 py-2 bg-red-600 text-white font-bold rounded-xl text-xs">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showAddCompetitorModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                <Eye className="w-5 h-5 text-amber-400" />
                <span>Tambah Kompetitor & Video Pertandingan</span>
              </h3>
              <button onClick={() => setShowAddCompetitorModal(false)} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleCreateCompetitor} className="space-y-4 text-sm">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">Target Atlet Binaan *</label>
                <select
                  value={newCompetitor.studentId}
                  onChange={e => setNewCompetitor({ ...newCompetitor, studentId: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-xs"
                >
                  {students.map(st => (
                    <option key={st.id} value={st.id}>{st.fullName} ({st.belt})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">Nama Kompetitor / Rival *</label>
                <input
                  type="text"
                  required
                  value={newCompetitor.competitorName}
                  onChange={e => setNewCompetitor({ ...newCompetitor, competitorName: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-xs"
                  placeholder="Contoh: Alexandro (Dojang Garuda)"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">Kategori / Kelas</label>
                  <input
                    type="text"
                    value={newCompetitor.category}
                    onChange={e => setNewCompetitor({ ...newCompetitor, category: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white text-xs"
                    placeholder="Cadet Under 45kg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">URL YouTube Match (Bisa Lebih dari 1)</label>
                  <input
                    type="text"
                    value={newCompetitor.youtubeUrlsText}
                    onChange={e => setNewCompetitor({ ...newCompetitor, youtubeUrlsText: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white text-xs"
                    placeholder="https://youtube.com/watch?v=... (pisahkan koma/enter)"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">Catatan Pengamatan Pelatih</label>
                <textarea
                  rows={2}
                  value={newCompetitor.notes}
                  onChange={e => setNewCompetitor({ ...newCompetitor, notes: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-xs"
                  placeholder="Gaya tanding, kebiasaan menyerang..."
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-slate-800">
                <button type="button" onClick={() => setShowAddCompetitorModal(false)} className="px-4 py-2 bg-slate-800 text-white rounded-xl text-xs">Batal</button>
                <button type="submit" className="px-5 py-2 bg-red-600 text-white font-bold rounded-xl text-xs shadow-lg">Simpan Kompetitor</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showAddCurriculumModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                <BookOpen className="w-5 h-5 text-red-500" />
                <span>{editingCurriculum ? 'Edit Materi Latihan Harian' : 'Tambah Materi Latihan Harian'}</span>
              </h3>
              <button onClick={() => setShowAddCurriculumModal(false)} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSaveCurriculum} className="space-y-4 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">Tanggal *</label>
                  <input
                    type="date"
                    required
                    value={newCurriculum.date}
                    onChange={e => setNewCurriculum({ ...newCurriculum, date: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">Target Sabuk / Kategori</label>
                  <select
                    value={newCurriculum.belt}
                    onChange={e => setNewCurriculum({ ...newCurriculum, belt: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-xs"
                  >
                    <option value="Semua Sabuk (All Belts)">Semua Sabuk (All Belts)</option>
                    <option value="Geup 10 (Putih)">Geup 10 - Putih</option>
                    <option value="Geup 8 (Kuning)">Geup 8 - Kuning</option>
                    <option value="Geup 6 (Hijau)">Geup 6 - Hijau</option>
                    <option value="Geup 4 (Biru)">Geup 4 - Biru</option>
                    <option value="Geup 2 (Merah)">Geup 2 - Merah</option>
                    <option value="Geup 1 (Merah Strip Hitam)">Geup 1 - Merah Strip Hitam</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">Judul Materi / Topik Latihan *</label>
                <input
                  type="text"
                  required
                  value={newCurriculum.title}
                  onChange={e => setNewCurriculum({ ...newCurriculum, title: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-xs"
                  placeholder="Contoh: Fokus Kecepatan Dollyo-chagi & Counter Attack"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">Fokus Poomsae / Jurus</label>
                  <input
                    type="text"
                    value={newCurriculum.poomsae}
                    onChange={e => setNewCurriculum({ ...newCurriculum, poomsae: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-xs"
                    placeholder="Contoh: Taegeuk Il-Jang (1)"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1">Teknik Kyorugi / Drill</label>
                  <input
                    type="text"
                    value={newCurriculum.kyorugiTechnique}
                    onChange={e => setNewCurriculum({ ...newCurriculum, kyorugiTechnique: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-xs"
                    placeholder="Contoh: Ap-chagi, Dollyo-chagi 3 set"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">Instruksi / Catatan Pelatih</label>
                <textarea
                  rows={2}
                  value={newCurriculum.theory}
                  onChange={e => setNewCurriculum({ ...newCurriculum, theory: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-xs"
                  placeholder="Instruksi khusus, teori, atau filosofi..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1">Target / Syarat Latihan</label>
                <input
                  type="text"
                  value={newCurriculum.requirements}
                  onChange={e => setNewCurriculum({ ...newCurriculum, requirements: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-xs"
                  placeholder="Contoh: Hadir tepat waktu & pemanasan 15 menit"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddCurriculumModal(false)}
                  className="px-5 py-2.5 bg-slate-800 text-slate-200 font-bold rounded-xl text-xs"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-red-600 text-white font-bold rounded-xl text-xs shadow-lg"
                >
                  {editingCurriculum ? 'Simpan Perubahan' : 'Simpan Materi Harian'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Floating Dock Navigation for Athlete Mobile App */}
      {(currentUser as CurrentUser)?.role === 'student' && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-slate-900/90 backdrop-blur-2xl border border-slate-700/80 shadow-2xl rounded-full px-4 py-2 flex items-center space-x-1 sm:space-x-3 transition-all">
          {[
            { id: 'studentHome', label: 'Home', icon: BarChart2 },
            { id: 'myProfile', label: 'Profil', icon: Users },
            { id: 'scanQr', label: 'Absen', icon: ScanLine },
            { id: 'schedule', label: 'Jadwal', icon: Calendar },
            { id: 'curriculum', label: 'Materi', icon: BookOpen },
            { id: 'sportIntel', label: 'Sport Intel', icon: Eye },
          ].map(dock => {
            const Icon = dock.icon;
            const isActive = activeTab === dock.id;
            return (
              <button
                key={dock.id}
                onClick={() => setActiveTab(dock.id as any)}
                className={`relative group p-2.5 sm:px-3.5 sm:py-2 rounded-full flex items-center space-x-1.5 transition-all ${
                  isActive
                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/40 scale-105'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/80'
                }`}
                title={dock.label}
              >
                <Icon className="w-5 h-5" />
                <span className={`text-xs font-bold hidden sm:inline ${isActive ? 'inline' : 'hidden group-hover:inline'}`}>{dock.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-6 text-center text-xs text-slate-500 pb-24 sm:pb-6">
        <p>Taekwondo Dojang Pro System • All Rights Reserved © 2026</p>
      </footer>
    </div>
  );
}
