import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import QRCode from 'qrcode';
import {
  Baby, Bell, CalendarDays, ChevronDown, ClipboardCheck, Download,
  FileText, HeartPulse, LayoutDashboard, Menu, Plus, Search,
  Settings, Stethoscope, UserRound, UsersRound, X, CheckCircle2,
  Activity, Clock3, Printer, Smartphone
} from 'lucide-react';
import './styles.css';

const initialPatients = [
  { id: 1, noRm: 'RM-00124', nik: '3273014812990001', name: 'Nisa Saputri', age: 28, obstetri: 'G3 P2 A0', address: 'Jl. Melati No. 12', status: 'Pemeriksaan ANC', gestational: '36 minggu', baby: null },
  { id: 2, noRm: 'RM-00119', nik: '3273015110980002', name: 'Dewi Kartika', age: 31, obstetri: 'G2 P1 A0', address: 'Jl. Mawar No. 8', status: 'Kontrol Rutin', gestational: '32 minggu', baby: null },
  { id: 3, noRm: 'RM-00108', nik: '3273014202000003', name: 'Ayu Maharani', age: 24, obstetri: 'G1 P0 A0', address: 'Jl. Anggrek No. 21', status: 'USG & Laboratorium', gestational: '28 minggu', baby: null }
];

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'patients', label: 'Data Ibu & Bayi', icon: UsersRound },
  { id: 'soap', label: 'Pemeriksaan SOAP', icon: ClipboardCheck },
  { id: 'delivery', label: 'Persalinan & Bayi', icon: Baby },
  { id: 'reports', label: 'Laporan COC/SOAP', icon: FileText }
];

function Sidebar({ active, setActive, open, setOpen }) {
  return (
    <>
      {open && <div className="sidebar-backdrop" onClick={() => setOpen(false)} />}
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><HeartPulse size={22} /></div>
          <strong>Bidan<span>Care</span></strong>
          <button className="mobile-close" onClick={() => setOpen(false)}><X size={20} /></button>
        </div>
        <div className="facility">
          <div className="facility-icon"><Stethoscope size={18} /></div>
          <div><strong>Puskesmas Sukamaju</strong><small>Unit Kebidanan</small></div>
          <ChevronDown size={15} />
        </div>
        <nav>
          <p className="nav-label">MENU UTAMA</p>
          {navItems.map(({ id, label, icon: Icon }) =>
            <button key={id} className={`nav-item ${active === id ? 'active' : ''}`}
              onClick={() => { setActive(id); setOpen(false); }}>
              <Icon size={19} /><span>{label}</span>
            </button>
          )}
        </nav>
        <div className="sidebar-bottom">
          <button className="nav-item"><Settings size={19} /><span>Pengaturan</span></button>
          <div className="profile">
            <div className="avatar">RA</div>
            <div><strong>Rina Amelia, S.Keb.</strong><small>Bidan / Nakes</small></div>
          </div>
        </div>
      </aside>
    </>
  );
}

function Header({ setOpen, search, setSearch, openQr }) {
  return (
    <header className="topbar">
      <button className="menu-button" onClick={() => setOpen(true)}><Menu size={22} /></button>
      <div className="search-box"><Search size={18} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari nama atau nomor rekam medis..." /></div>
      <div className="top-actions">
        <button className="icon-button qr-button" title="Buka dari HP" onClick={openQr}><Smartphone size={20} /></button>
        <button className="icon-button"><Bell size={20} /><i /></button>
        <div className="top-profile"><div className="avatar small">RA</div><ChevronDown size={15} /></div>
      </div>
    </header>
  );
}

function Dashboard({ setActive, setSelected, openRegister }) {
  const cards = [
    { icon: UsersRound, tone: 'teal', label: 'Pasien Terdaftar', value: '24', detail: 'data ibu aktif' },
    { icon: ClipboardCheck, tone: 'pink', label: 'Pemeriksaan Hari Ini', value: '8', detail: '5 telah selesai' },
    { icon: Baby, tone: 'purple', label: 'Persalinan', value: '3', detail: '1 dalam pemantauan' },
    { icon: CheckCircle2, tone: 'orange', label: 'Berkas Lengkap', value: '19', detail: 'dari 24 kasus' }
  ];
  return (
    <main className="content">
      <div className="page-heading">
        <div><p className="date-label">Senin, 12 Desember 2026</p><h1>Selamat pagi, Rina</h1><p className="subtitle">Ringkasan pelayanan bidan hari ini.</p></div>
        <button className="primary-button" onClick={openRegister}><Plus size={18} />Registrasi Pasien</button>
      </div>
      <section className="stats-grid">
        {cards.map(({ icon: Icon, ...card }) => <article className="stat-card" key={card.label}>
          <div className={`stat-icon ${card.tone}`}><Icon size={21} /></div>
          <div className="stat-copy"><p>{card.label}</p><strong>{card.value}</strong><small>{card.detail}</small></div>
        </article>)}
      </section>
      <section className="dashboard-grid">
        <div className="panel patient-panel">
          <div className="panel-header"><div><h2>Pasien Aktif Hari Ini</h2><p>Data terhubung dengan riwayat SOAP</p></div><button className="text-button" onClick={() => setActive('patients')}>Lihat Semua</button></div>
          <div className="patient-list">
            {initialPatients.map(p =>
              <button className="patient-row" key={p.id} onClick={() => { setSelected(p); setActive('soap'); }}>
                <div className="patient-avatar">{p.name.split(' ').map(x => x[0]).join('').slice(0, 2)}</div>
                <div className="patient-main"><strong>{p.name}</strong><small>{p.noRm} · {p.obstetri}</small></div>
                <span className="status-tag">{p.status}</span>
                <ChevronDown size={16} />
              </button>
            )}
          </div>
        </div>
        <aside className="panel quick-panel">
          <div className="panel-header compact"><div><h2>Aksi Cepat</h2><p>Use Case MVP</p></div></div>
          <button onClick={() => setActive('soap')}><ClipboardCheck size={18} /><span><strong>Input Pemeriksaan SOAP</strong><small>Lihat riwayat lintas nakes</small></span></button>
          <button onClick={() => setActive('delivery')}><Baby size={18} /><span><strong>Catat Persalinan</strong><small>Checklist & status bayi</small></span></button>
          <button onClick={() => setActive('reports')}><Printer size={18} /><span><strong>Cetak Laporan COC</strong><small>Gabungan riwayat kunjungan</small></span></button>
        </aside>
      </section>
    </main>
  );
}

function RegisterModal({ onClose, onSave }) {
  const [form, setForm] = useState({ name: '', nik: '', address: '', obstetri: '', phone: '' });
  const set = (key, value) => setForm(f => ({ ...f, [key]: value }));
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header"><div><h2>Registrasi Pasien Ibu</h2><p>UC-01 · Data ibu dan bayi baru lahir</p></div><button onClick={onClose}><X size={20} /></button></div>
        <div className="form-grid">
          <label>Nama Ibu<input value={form.name} onChange={e => set('name', e.target.value)} placeholder="Nama lengkap" /></label>
          <label>NIK<input value={form.nik} onChange={e => set('nik', e.target.value)} placeholder="16 digit" /></label>
          <label className="wide">Alamat<textarea value={form.address} onChange={e => set('address', e.target.value)} placeholder="Alamat lengkap" /></label>
          <label>Riwayat Obstetri / Penyakit<textarea value={form.obstetri} onChange={e => set('obstetri', e.target.value)} placeholder="Contoh: G2 P1 A0 / hipertensi" /></label>
          <label>Nomor Telepon<input value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="08xxxxxxxxxx" /></label>
        </div>
        <div className="modal-actions"><button className="secondary-button" onClick={onClose}>Batal</button><button className="primary-button" onClick={() => onSave(form)}>Simpan Data Ibu</button></div>
      </div>
    </div>
  );
}

function PatientsPage({ setActive, setSelected, openRegister, search }) {
  const [patients, setPatients] = useState(initialPatients);
  const filtered = patients.filter(p => `${p.name} ${p.noRm}`.toLowerCase().includes(search.toLowerCase()));
  return (
    <main className="content">
      <div className="page-heading"><div><p className="date-label">UC-01 · Manajemen Data</p><h1>Data Ibu & Bayi</h1><p className="subtitle">Registrasi dan kelola hubungan data bayi dengan ibu.</p></div><button className="primary-button" onClick={openRegister}><Plus size={18} />Tambah Ibu</button></div>
      <div className="panel table-panel">
        <div className="panel-header"><div><h2>Daftar Pasien Ibu</h2><p>{filtered.length} pasien ditampilkan</p></div></div>
        <div className="table-wrap"><table><thead><tr><th>Pasien</th><th>No. RM / NIK</th><th>Riwayat</th><th>Status</th><th>Aksi</th></tr></thead>
          <tbody>{filtered.map(p => <tr key={p.id}><td><strong>{p.name}</strong><small className="cell-sub">{p.age} tahun</small></td><td>{p.noRm}<small className="cell-sub">{p.nik}</small></td><td>{p.obstetri}<small className="cell-sub">{p.address}</small></td><td><span className="status-tag">{p.status}</span></td><td><button className="secondary-button" onClick={() => { setSelected(p); setActive('soap'); }}>Buka Profil</button></td></tr>)}</tbody>
        </table></div>
      </div>
    </main>
  );
}

function SoapPage({ selected, setSelected, patients }) {
  const [tab, setTab] = useState('soap');
  const [records, setRecords] = useState([
    { id: 1, type: 'Hamil', date: '12 Des 2026 · 08:30', staff: 'Bidan Maya', s: 'Keluhan pusing ringan, gerak janin aktif.', o: 'TD 118/78 mmHg, TFU 30 cm, DJJ 140x/menit.', a: 'Kehamilan aterm, tidak ada tanda bahaya.', p: 'Lanjut ANC 2 minggu, kontrol jika keluhan bertambah.' }
  ]);
  const [form, setForm] = useState({ type: 'Hamil', s: '', o: '', a: '', p: '' });
  const save = () => {
    if (!form.s && !form.o) return;
    setRecords(r => [{ id: Date.now(), type: form.type, date: '12 Des 2026 · 10:12', staff: 'Rina Amelia, S.Keb.', s: form.s, o: form.o, a: form.a, p: form.p }, ...r]);
    setForm({ type: 'Hamil', s: '', o: '', a: '', p: '' });
  };
  const patient = selected || patients[0];
  return (
    <main className="content soap-page">
      <div className="page-heading"><div><p className="date-label">UC-02 · Pemeriksaan Kolaboratif</p><h1>Profil & Riwayat Pemeriksaan</h1></div></div>
      <div className="profile-bar">
        <div className="patient-avatar large">{patient.name.split(' ').map(x => x[0]).join('').slice(0, 2)}</div>
        <div className="profile-name"><strong>{patient.name}</strong><small>{patient.noRm} · {patient.obstetri} · {patient.gestational}</small></div>
        <select value={patient.id} onChange={e => setSelected(patients.find(p => p.id === Number(e.target.value)))}>
          {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
      </div>
      <div className="tabs"><button className={tab === 'soap' ? 'active' : ''} onClick={() => setTab('soap')}>Pemeriksaan SOAP</button><button className={tab === 'history' ? 'active' : ''} onClick={() => setTab('history')}>Riwayat kunjungan ({records.length})</button></div>
      {tab === 'soap' ? (
        <div className="soap-grid">
          <section className="panel soap-form">
            <div className="panel-header"><div><h2>Input Pemeriksaan Baru</h2><p>Dicatat oleh Rina Amelia, S.Keb.</p></div><select value={form.type} onChange={e => setForm({...form, type: e.target.value})}><option>Hamil</option><option>Bersalin</option><option>Nifas</option></select></div>
            <div className="soap-fields">
              <label><b>S</b><span>Subjective — keluhan pasien</span><textarea value={form.s} onChange={e => setForm({...form, s: e.target.value})} placeholder="Keluhan dan riwayat subjektif..." /></label>
              <label><b>O</b><span>Objective — tekanan darah & hasil pemeriksaan</span><textarea value={form.o} onChange={e => setForm({...form, o: e.target.value})} placeholder="TD, nadi, suhu, TFU, DJJ..." /></label>
              <label><b>A</b><span>Assessment — penilaian</span><textarea value={form.a} onChange={e => setForm({...form, a: e.target.value})} placeholder="Diagnosis dan kondisi pasien..." /></label>
              <label><b>P</b><span>Planning — rencana asuhan</span><textarea value={form.p} onChange={e => setForm({...form, p: e.target.value})} placeholder="Tindakan, edukasi, kontrol..." /></label>
            </div>
            <div className="form-footer"><small><Clock3 size={14} /> Akan tersimpan otomatis dengan nama petugas dan waktu.</small><button className="primary-button" onClick={save}>Simpan Pemeriksaan</button></div>
          </section>
          <aside className="panel timeline-panel"><div className="panel-header compact"><div><h2>Riwayat Terakhir</h2></div></div>{records.map(r =>
            <div className="record-card" key={r.id}><div className="record-meta"><span>{r.type}</span><small>{r.date}</small></div><strong>{r.staff}</strong><p>{r.a || r.s}</p></div>
          )}</aside>
        </div>
      ) : (
        <div className="history-list">{records.map(r => <article className="panel history-card" key={r.id}><div className="record-meta"><span>{r.type}</span><small>{r.date} · {r.staff}</small></div><div className="soap-summary"><div><b>S</b><p>{r.s}</p></div><div><b>O</b><p>{r.o}</p></div><div><b>A</b><p>{r.a}</p></div><div><b>P</b><p>{r.p}</p></div></div></article>)}</div>
      )}
    </main>
  );
}

function DeliveryPage({ selected, patients }) {
  const patient = selected || patients[0];
  const checklist = ['Persiapan persalinan', 'Pemantauan kala I', 'Pemberian oksitosin', 'Pencatatan waktu lahir', 'Pemeriksaan bayi baru lahir', 'IMD dan Hepatitis B', 'Pemantauan kala IV', 'Kelengkapan berkas kelahiran'];
  const [checked, setChecked] = useState([0, 1, 2, 3, 4, 5]);
  const [savedBaby, setSavedBaby] = useState(false);
  return (
    <main className="content">
      <div className="page-heading"><div><p className="date-label">UC-03 · Checklist Persalinan</p><h1>Persalinan & Kelahiran</h1><p className="subtitle">Ibu: {patient.name}</p></div></div>
      <div className="delivery-grid">
        <section className="panel">
          <div className="panel-header"><div><h2>Checklist Ringkas Tahapan</h2><p>{checked.length} dari {checklist.length} langkah tercatat</p></div></div>
          <div className="checklist">{checklist.map((item, i) => <label key={item} className={checked.includes(i) ? 'checked' : ''}><input type="checkbox" checked={checked.includes(i)} onChange={() => setChecked(c => c.includes(i) ? c.filter(v => v !== i) : [...c, i])} /><span>{String(i + 1).padStart(2, '0')}</span><strong>{item}</strong></label>)}</div>
        </section>
        <section className="panel baby-form">
          <div className="panel-header"><div><h2>Data Bayi Baru Lahir</h2><p>Terhubung otomatis ke data ibu</p></div></div>
          <div className="baby-fields">
            <label>Nama Sementara<input value={`Bayi Ny. ${patient.name}`} readOnly /></label>
            <label>Waktu Lahir<input type="datetime-local" defaultValue="2026-12-12T08:30" /></label>
            <label>Berat Badan (gram)<input type="number" defaultValue="3200" /></label>
            <label>Panjang Badan (cm)<input type="number" defaultValue="49" /></label>
            <label>IMD<select defaultValue="Dilakukan"><option>Belum Dilakukan</option><option>Dilakukan</option></select></label>
            <label>Hepatitis B0<select defaultValue="Sudah"><option>Belum</option><option>Sudah</option></select></label>
          </div>
          <div className="document-checks"><strong>Status Berkas</strong><label><input type="checkbox" /> Surat Keterangan Lahiran</label><label><input type="checkbox" /> Kelengkapan Akta Kelahiran</label></div>
          <button className="primary-button full-button" onClick={() => setSavedBaby(true)}>{savedBaby ? <><CheckCircle2 size={18} /> Data Bayi Tersimpan</> : 'Simpan Data Kelahiran'}</button>
        </section>
      </div>
    </main>
  );
}

function ReportsPage({ selected, patients }) {
  const patient = selected || patients[0];
  const [format, setFormat] = useState('COC');
  const [downloaded, setDownloaded] = useState(false);
  return (
    <main className="content">
      <div className="page-heading"><div><p className="date-label">UC-04 · Pelaporan Otomatis</p><h1>Laporan SOAP & COC</h1><p className="subtitle">Gabungkan seluruh riwayat kunjungan tanpa mengetik ulang.</p></div></div>
      <div className="report-layout">
        <aside className="panel report-settings">
          <div className="panel-header"><div><h2>Pengaturan Laporan</h2></div></div>
          <label>Pasien<select value={patient.id} onChange={() => {}}><option value={patient.id}>{patient.name} — {patient.noRm}</option></select></label>
          <label>Jenis Laporan<div className="format-switch"><button className={format === 'COC' ? 'active' : ''} onClick={() => setFormat('COC')}>COC</button><button className={format === 'SOAP' ? 'active' : ''} onClick={() => setFormat('SOAP')}>SOAP</button></div></label>
          <button className="primary-button full-button" onClick={() => setDownloaded(true)}><Download size={18} /> Unduh PDF</button>
          {downloaded && <p className="download-success"><CheckCircle2 size={15} /> Laporan {format} siap dicetak</p>}
        </aside>
        <section className="report-paper">
          <div className="report-title"><div className="brand-mark"><HeartPulse size={18} /></div><div><strong>Puskesmas Sukamaju</strong><small>Laporan {format} Asuhan Kebidanan</small></div></div>
          <div className="report-patient"><strong>{patient.name}</strong><span>{patient.noRm} · {patient.obstetri}</span></div>
          <h3>Ringkasan Riwayat Kunjungan</h3>
          <div className="report-entry"><div><strong>12 Desember 2026 · 08:30</strong><small>Bidan Maya · Jenis: Hamil</small></div><p><b>S:</b> Keluhan pusing ringan, gerak janin aktif.</p><p><b>O:</b> TD 118/78 mmHg, TFU 30 cm, DJJ 140x/menit.</p><p><b>A:</b> Kehamilan aterm, tidak ada tanda bahaya.</p><p><b>P:</b> Lanjut ANC 2 minggu, kontrol jika keluhan bertambah.</p></div>
          <div className="report-footer"><span>Dicetak: 12 Desember 2026</span><strong>Rina Amelia, S.Keb.</strong></div>
        </section>
      </div>
    </main>
  );
}

function MobileQrModal({ onClose }) {
  const mobileUrl = 'http://192.168.12.131:5173';
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const canvas = document.getElementById('mobile-app-qr');
    if (canvas) {
      QRCode.toCanvas(canvas, mobileUrl, {
        width: 220,
        margin: 2,
        color: { dark: '#1d2939', light: '#ffffff' }
      });
    }
  }, []);

  const copyUrl = async () => {
    await navigator.clipboard?.writeText(mobileUrl);
    setCopied(true);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="qr-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div><h2>Buka aplikasi dari HP</h2><p>Pindai QR atau gunakan alamat jaringan</p></div>
          <button onClick={onClose}><X size={20} /></button>
        </div>
        <div className="qr-content">
          <div className="qr-frame"><canvas id="mobile-app-qr" /></div>
          <div className="qr-instruction">
            <Smartphone size={20} />
            <strong>Pastikan HP terhubung ke Wi-Fi yang sama</strong>
          </div>
          <button className="url-copy" onClick={copyUrl}>
            <span>{mobileUrl}</span><b>{copied ? 'Tersalin' : 'Salin'}</b>
          </button>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [active, setActive] = useState('dashboard');
  const [open, setOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [selected, setSelected] = useState(initialPatients[0]);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [search, setSearch] = useState('');
  const openRegister = () => setRegisterOpen(true);
  const savePatient = form => {
    if (!form.name) return;
    setRegisterOpen(false);
  };
  return (
    <div className="app-shell">
      <Sidebar active={active} setActive={setActive} open={open} setOpen={setOpen} />
      <div className="main-shell">
        <Header setOpen={setOpen} search={search} setSearch={setSearch} openQr={() => setQrOpen(true)} />
        {active === 'dashboard' && <Dashboard setActive={setActive} setSelected={setSelected} openRegister={openRegister} />}
        {active === 'patients' && <PatientsPage setActive={setActive} setSelected={setSelected} openRegister={openRegister} search={search} />}
        {active === 'soap' && <SoapPage selected={selected} setSelected={setSelected} patients={initialPatients} />}
        {active === 'delivery' && <DeliveryPage selected={selected} patients={initialPatients} />}
        {active === 'reports' && <ReportsPage selected={selected} patients={initialPatients} />}
      </div>
      {registerOpen && <RegisterModal onClose={() => setRegisterOpen(false)} onSave={savePatient} />}
      {qrOpen && <MobileQrModal onClose={() => setQrOpen(false)} />}
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
