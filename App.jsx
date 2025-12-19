import React, { useState } from 'react';
import { Plus, Calendar, User, MapPin, Edit2, Check, X, Download, Bell, AlertTriangle, FileText, ChevronDown, ChevronUp, CalendarDays, Copy } from 'lucide-react';

const GENEHMIGUNGSTYPEN = [
  'Gewässerquerung', 'DB/SWEG', 'Aufbruchgenehmigung Gemeinde', 'VAO Gemeinde',
  'Aufbruchgenehmigung Land', 'VAO Land', 'Naturschutzgebiet', 'Hochwasserschutzgebiet',
  'Kampfmittelschutz', 'Denkmalschutz', 'Andere Genehmigungen'
];

const UNTERLAGEN_CONFIG = {
  'VAO Gemeinde': ['Straßen ausgemessen + Regelpläne', 'VZP', 'Ampeln', 'Datum von - bis'],
  'VAO Land': ['Straßen ausgemessen + Regelpläne', 'VZP', 'Ampeln', 'Datum von - bis'],
  'Aufbruchgenehmigung Land': ['Dokumentation', 'Pläne', 'Bodengutachten', 'Datum von - bis'],
  'Gewässerquerung': ['Dokumentation', 'Pläne', 'Bodengutachten', 'Datum von - bis'],
  'DB/SWEG': ['Dokumentation', 'Pläne', 'Bodengutachten', 'Datum von - bis']
};

const UNTERLAGEN_STATUS = [
  { id: 'nicht_notwendig', label: 'Nicht notwendig', color: 'bg-slate-200 text-slate-700' },
  { id: 'in_bearbeitung', label: 'In Bearbeitung', color: 'bg-yellow-200 text-yellow-800' },
  { id: 'erhalten', label: 'Erhalten', color: 'bg-green-200 text-green-800' }
];

const VORBEGEHUNGSTERMIN_STATUS = [
  { id: 'nicht_notwendig', label: 'Nicht notwendig', color: 'bg-slate-200 text-slate-700' },
  { id: 'beantragt', label: 'Beantragt', color: 'bg-yellow-200 text-yellow-800' },
  { id: 'vereinbart', label: 'Vereinbart', color: 'bg-green-200 text-green-800' }
];

const STATUSES = [
  { id: 'beantragt', label: 'Beantragt', color: 'bg-blue-100 text-blue-800' },
  { id: 'rueckmeldung', label: 'Rückmeldung', color: 'bg-yellow-100 text-yellow-800' },
  { id: 'ueberarbeitet', label: 'Überarbeitet', color: 'bg-purple-100 text-purple-800' },
  { id: 'genehmigt', label: 'Genehmigt', color: 'bg-green-100 text-green-800' },
  { id: 'abgelehnt', label: 'Abgelehnt', color: 'bg-red-100 text-red-800' }
];

const initialPermits = [
  { 
    id: 1, typ: 'Aufbruchgenehmigung Gemeinde', trackingNummer: 'AG-2024-001',
    dp: 'DP001', pop: 'POP-123', bbBhAc: 'BB-456',
    beschreibung: 'Aufbruch Hauptstraße 45-67', gemeinde: 'Frankfurt', 
    bearbeiter: 'Anna Schmidt', status: 'beantragt', email: 'anna.schmidt@beispiel.de',
    faelligkeitsdatum: '2025-01-15', beantragtAm: '2024-12-15',
    ausfuehrungVon: '2025-01-20', ausfuehrungBis: '2025-02-28',
    ersteRueckmeldungAm: '', ersteUeberarbeitungAm: '',
    zweiteRueckmeldungAm: '', zweiteUeberarbeitungAm: '', genehmigtAm: '', notizen: '',
    unterlagen: {}
  },
  { 
    id: 2, typ: 'Gewässerquerung', trackingNummer: 'GQ-2024-015',
    dp: 'DP002', pop: 'POP-789', bbBhAc: 'AC-321',
    beschreibung: 'Querung Main bei Offenbach', gemeinde: 'Offenbach', 
    bearbeiter: 'Maria Weber', status: 'rueckmeldung', email: 'maria.weber@beispiel.de',
    faelligkeitsdatum: '2025-01-05', beantragtAm: '2024-12-10',
    ausfuehrungVon: '2025-01-10', ausfuehrungBis: '2025-03-15',
    ersteRueckmeldungAm: '2024-12-18', ersteUeberarbeitungAm: '',
    zweiteRueckmeldungAm: '', zweiteUeberarbeitungAm: '', genehmigtAm: '',
    notizen: 'Wartet auf Unterlagen',
    unterlagen: {
      'Dokumentation': { status: 'in_bearbeitung', datum: '2024-12-12' },
      'Pläne': { status: 'erhalten', datum: '2024-12-15' },
      'Bodengutachten': { status: 'nicht_notwendig', datum: '' },
      'Datum von - bis': { status: '', datum: '2024-12-20', datumBis: '2025-01-10' }
    },
    vorbegehungsTermin: { status: 'vereinbart', datum: '2024-12-22', kommentar: 'Termin mit Wasserwirtschaftsamt vereinbart. Hauptthemen: Schutzmaßnahmen, Bautechnik' },
    verlaengerungen: []
  },
  { 
    id: 3, typ: 'VAO Gemeinde', trackingNummer: 'VAO-2024-008',
    dp: 'DP003', pop: 'POP-456', bbBhAc: 'BH-789',
    beschreibung: 'Verkehrsführung Bahnhofstraße', gemeinde: 'Darmstadt', 
    bearbeiter: 'Rozita Kokoli', status: 'genehmigt', email: 'rozita.kokoli@beispiel.de',
    faelligkeitsdatum: '2024-12-20', beantragtAm: '2024-11-15',
    ausfuehrungVon: '2024-12-22', ausfuehrungBis: '2025-01-31',
    ersteRueckmeldungAm: '2024-11-28', ersteUeberarbeitungAm: '2024-12-02',
    zweiteRueckmeldungAm: '', zweiteUeberarbeitungAm: '', genehmigtAm: '2024-12-10',
    notizen: 'Alle Unterlagen vollständig',
    unterlagen: {
      'Straßen ausgemessen + Regelpläne': { status: 'erhalten', datum: '2024-11-20' },
      'VZP': { status: 'erhalten', datum: '2024-11-22' },
      'Ampeln': { status: 'nicht_notwendig', datum: '' },
      'Datum von - bis': { status: '', datum: '2024-12-22', datumBis: '2025-01-20' }
    },
    vorbegehungsTermin: { status: 'vereinbart', datum: '2024-11-18', kommentar: 'Termin erfolgreich durchgeführt' },
    verlaengerungen: [
      {
        id: Date.now() - 1000,
        beantragtAm: '2025-01-15',
        genehmigtAm: '2025-01-18',
        neuesFrist: '2025-02-28',
        grund: 'Bauverzögerung wegen Wetter'
      }
    ]
  }
];

export default function PermitsTracker() {
  const [permits, setPermits] = useState(initialPermits);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingPermitFull, setEditingPermitFull] = useState(null);
  const [editingNote, setEditingNote] = useState(null);
  const [expandedDates, setExpandedDates] = useState({});
  const [expandedUnterlagen, setExpandedUnterlagen] = useState({});
  const [expandedVerlaengerungen, setExpandedVerlaengerungen] = useState({});
  const [editingAusfuehrung, setEditingAusfuehrung] = useState(null);
  const [editingFaelligkeit, setEditingFaelligkeit] = useState(null);
  const [filterBearbeiter, setFilterBearbeiter] = useState('alle');
  const [filterGemeinde, setFilterGemeinde] = useState('alle');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showCalendarExport, setShowCalendarExport] = useState(false);
  const [calendarFilter, setCalendarFilter] = useState({ type: 'gemeinde', value: 'alle', interval: 'monthly' });
  const [bearbeiterList, setBearbeiterList] = useState([
    { name: 'Rozita Kokoli', email: 'rozita.kokoli@beispiel.de' },
    { name: 'Madalina Zelincu', email: 'madalina.zelincu@beispiel.de' },
    { name: 'Nicole Schillinger', email: 'nicole.schillinger@beispiel.de' },
    { name: 'Sylvia Müller', email: 'sylvia.mueller@beispiel.de' },
    { name: 'Silvia Cornejo Stona', email: 'silvia.cornejo.stona@beispiel.de' }
  ]);
  const [showAddBearbeiter, setShowAddBearbeiter] = useState(false);
  const [neuerBearbeiter, setNeuerBearbeiter] = useState({ name: '', email: '' });
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  
  const ADMIN_PASSWORD = "SilviaLenz2024";

  const uniqueBearbeiter = ['alle', ...new Set([...permits.map(p => p.bearbeiter), ...bearbeiterList.map(b => b.name)])];
  const uniqueGemeinden = ['alle', ...new Set(permits.map(p => p.gemeinde))];

  const getBearbeiterEmail = (name) => {
    const bearbeiter = bearbeiterList.find(b => b.name === name);
    return bearbeiter ? bearbeiter.email : '';
  };

  const addBearbeiter = () => {
    if (neuerBearbeiter.name.trim() && neuerBearbeiter.email.trim() && 
        !bearbeiterList.some(b => b.name === neuerBearbeiter.name.trim())) {
      setBearbeiterList([...bearbeiterList, { 
        name: neuerBearbeiter.name.trim(), 
        email: neuerBearbeiter.email.trim() 
      }]);
      setNeuerBearbeiter({ name: '', email: '' });
      setShowAddBearbeiter(false);
    }
  };

  const handleAdminLogin = () => {
    if (adminPassword === ADMIN_PASSWORD) {
      setIsAdmin(true);
      setShowAdminLogin(false);
      setAdminPassword('');
    } else {
      alert('Falsches Passwort! Nur Silvia Lenz (Administrator*in) hat Zugriff auf diese Funktion.');
      setAdminPassword('');
    }
  };

  const handleAdminLogout = () => {
    setIsAdmin(false);
  };

  const deletePermit = (id) => {
    if (window.confirm('Möchten Sie diese Genehmigung wirklich löschen?')) {
      setPermits(permits.filter(p => p.id !== id));
    }
  };

  const duplicatePermit = (permit) => {
    setShowAddForm(true);
  };

  const editPermit = (permit) => {
    setEditingPermitFull({...permit});
    setShowAddForm(true);
  };

  const saveEditedPermitFull = () => {
    if (editingPermitFull && editingPermitFull.typ && editingPermitFull.trackingNummer && 
        editingPermitFull.dp && editingPermitFull.pop && editingPermitFull.bbBhAc && 
        editingPermitFull.gemeinde && editingPermitFull.bearbeiter) {
      setPermits(permits.map(p => p.id === editingPermitFull.id ? editingPermitFull : p));
      setEditingPermitFull(null);
      setShowAddForm(false);
      alert('Änderungen wurden gespeichert!');
    } else {
      alert('Bitte füllen Sie alle Pflichtfelder aus: Typ, Tracking-Nummer, DP, POP, BB/BH/AC, Gemeinde, Bearbeiter*in');
    }
  };

  const cancelEditFull = () => {
    setEditingPermitFull(null);
    setShowAddForm(false);
  };

  const addVerlaengerung = (permitId) => {
    const neueVerlaengerung = {
      id: Date.now(),
      beantragtAm: '',
      genehmigtAm: '',
      neuesFrist: '',
      grund: ''
    };
    setPermits(permits.map(p => {
      if (p.id === permitId) {
        return {
          ...p,
          verlaengerungen: [...(p.verlaengerungen || []), neueVerlaengerung]
        };
      }
      return p;
    }));
  };

  const updateVerlaengerung = (permitId, verlaengerungId, field, value) => {
    setPermits(permits.map(p => {
      if (p.id === permitId) {
        return {
          ...p,
          verlaengerungen: p.verlaengerungen.map(v => 
            v.id === verlaengerungId ? { ...v, [field]: value } : v
          )
        };
      }
      return p;
    }));
  };

  const deleteVerlaengerung = (permitId, verlaengerungId) => {
    if (window.confirm('Möchten Sie diese Verlängerung wirklich löschen?')) {
      setPermits(permits.map(p => {
        if (p.id === permitId) {
          return {
            ...p,
            verlaengerungen: p.verlaengerungen.filter(v => v.id !== verlaengerungId)
          };
        }
        return p;
      }));
    }
  };

  const isVAO = (typ) => {
    return typ === 'VAO Gemeinde' || typ === 'VAO Land';
  };

  const getAktuelleGueltigkeitVAO = (permit) => {
    if (!isVAO(permit.typ)) return null;
    
    const verlaengerungen = permit.verlaengerungen || [];
    if (verlaengerungen.length === 0) {
      const datumVonBis = permit.unterlagen?.['Datum von - bis'];
      if (datumVonBis?.datum && datumVonBis?.datumBis) {
        return {
          von: datumVonBis.datum,
          bis: datumVonBis.datumBis,
          anzahlVerlaengerungen: 0
        };
      }
      return null;
    }
    
    const genehmigteVerlaengerungen = verlaengerungen.filter(v => v.genehmigtAm && v.neuesFrist);
    if (genehmigteVerlaengerungen.length === 0) return null;
    
    const letzteVerlaengerung = genehmigteVerlaengerungen.reduce((latest, current) => {
      return new Date(current.neuesFrist) > new Date(latest.neuesFrist) ? current : latest;
    });
    
    const datumVonBis = permit.unterlagen?.['Datum von - bis'];
    return {
      von: datumVonBis?.datum || '',
      bis: letzteVerlaengerung.neuesFrist,
      anzahlVerlaengerungen: verlaengerungen.length
    };
  };

  const getVAOWarnung = (permit) => {
    const gueltigkeit = getAktuelleGueltigkeitVAO(permit);
    if (!gueltigkeit || !gueltigkeit.bis) return null;
    
    const heute = new Date();
    const ablauf = new Date(gueltigkeit.bis);
    const diffTime = ablauf - heute;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      return { typ: 'abgelaufen', tage: Math.abs(diffDays) };
    } else if (diffDays <= 7) {
      return { typ: 'bald_abgelaufen', tage: diffDays };
    }
    return null;
  };

  const getVAOWarnungen = () => {
    return permits.filter(p => {
      if (!isVAO(p.typ)) return false;
      const warnung = getVAOWarnung(p);
      return warnung !== null;
    });
  };

  const generateICS = () => {
    let filteredData = permits;
    
    if (calendarFilter.type === 'gemeinde' && calendarFilter.value !== 'alle') {
      filteredData = filteredData.filter(p => p.gemeinde === calendarFilter.value);
    } else if (calendarFilter.type === 'bearbeiter' && calendarFilter.value !== 'alle') {
      filteredData = filteredData.filter(p => p.bearbeiter === calendarFilter.value);
    }

    const events = [];
    filteredData.forEach(p => {
      if (p.faelligkeitsdatum) {
        events.push({
          title: `Fällig: ${p.typ} - ${p.trackingNummer}`,
          description: `${p.beschreibung || ''}\nGemeinde: ${p.gemeinde}\nBearbeiter*in: ${p.bearbeiter}\nStatus: ${STATUSES.find(s => s.id === p.status)?.label}`,
          date: p.faelligkeitsdatum,
          location: p.gemeinde
        });
      }
      if (p.beantragtAm) {
        events.push({
          title: `Beantragt: ${p.typ} - ${p.trackingNummer}`,
          description: `${p.beschreibung || ''}\nGemeinde: ${p.gemeinde}\nBearbeiter*in: ${p.bearbeiter}`,
          date: p.beantragtAm,
          location: p.gemeinde
        });
      }
      if (p.ersteRueckmeldungAm) {
        events.push({
          title: `1. Rückmeldung: ${p.typ} - ${p.trackingNummer}`,
          description: `${p.beschreibung || ''}\nGemeinde: ${p.gemeinde}\nBearbeiter*in: ${p.bearbeiter}`,
          date: p.ersteRueckmeldungAm,
          location: p.gemeinde
        });
      }
      if (p.genehmigtAm) {
        events.push({
          title: `Genehmigt: ${p.typ} - ${p.trackingNummer}`,
          description: `${p.beschreibung || ''}\nGemeinde: ${p.gemeinde}\nBearbeiter*in: ${p.bearbeiter}`,
          date: p.genehmigtAm,
          location: p.gemeinde
        });
      }
    });

    const icsEvents = events.map(e => {
      const date = e.date.replace(/-/g, '');
      return `BEGIN:VEVENT
UID:${Date.now()}-${Math.random()}@genehmigungstracker
DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z
DTSTART;VALUE=DATE:${date}
SUMMARY:${e.title}
DESCRIPTION:${e.description.replace(/\n/g, '\\n')}
LOCATION:${e.location}
END:VEVENT`;
    }).join('\n');

    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Genehmigungs-Tracker//DE
CALSCALE:GREGORIAN
METHOD:PUBLISH
X-WR-CALNAME:Genehmigungen ${calendarFilter.type === 'gemeinde' ? calendarFilter.value : calendarFilter.value}
X-WR-TIMEZONE:Europe/Berlin
${icsEvents}
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `kalender_${calendarFilter.type}_${calendarFilter.value}_${new Date().toISOString().split('T')[0]}.ics`;
    link.click();
    setShowCalendarExport(false);
  };

  const generateAllGemeindenICS = () => {
    const gemeinden = uniqueGemeinden.filter(g => g !== 'alle');
    
    gemeinden.forEach(gemeinde => {
      const filteredData = permits.filter(p => p.gemeinde === gemeinde);
      
      const events = [];
      filteredData.forEach(p => {
        if (p.faelligkeitsdatum) {
          events.push({
            title: `Fällig: ${p.typ} - ${p.trackingNummer}`,
            description: `${p.beschreibung || ''}\nGemeinde: ${p.gemeinde}\nBearbeiter*in: ${p.bearbeiter}\nStatus: ${STATUSES.find(s => s.id === p.status)?.label}`,
            date: p.faelligkeitsdatum,
            location: p.gemeinde
          });
        }
        if (p.beantragtAm) {
          events.push({
            title: `Beantragt: ${p.typ} - ${p.trackingNummer}`,
            description: `${p.beschreibung || ''}\nGemeinde: ${p.gemeinde}\nBearbeiter*in: ${p.bearbeiter}`,
            date: p.beantragtAm,
            location: p.gemeinde
          });
        }
        if (p.ersteRueckmeldungAm) {
          events.push({
            title: `1. Rückmeldung: ${p.typ} - ${p.trackingNummer}`,
            description: `${p.beschreibung || ''}\nGemeinde: ${p.gemeinde}\nBearbeiter*in: ${p.bearbeiter}`,
            date: p.ersteRueckmeldungAm,
            location: p.gemeinde
          });
        }
        if (p.genehmigtAm) {
          events.push({
            title: `Genehmigt: ${p.typ} - ${p.trackingNummer}`,
            description: `${p.beschreibung || ''}\nGemeinde: ${p.gemeinde}\nBearbeiter*in: ${p.bearbeiter}`,
            date: p.genehmigtAm,
            location: p.gemeinde
          });
        }
      });

      const icsEvents = events.map(e => {
        const date = e.date.replace(/-/g, '');
        return `BEGIN:VEVENT
UID:${Date.now()}-${Math.random()}@genehmigungstracker
DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z
DTSTART;VALUE=DATE:${date}
SUMMARY:${e.title}
DESCRIPTION:${e.description.replace(/\n/g, '\\n')}
LOCATION:${e.location}
END:VEVENT`;
      }).join('\n');

      const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Genehmigungs-Tracker//DE
CALSCALE:GREGORIAN
METHOD:PUBLISH
X-WR-CALNAME:Genehmigungen ${gemeinde}
X-WR-TIMEZONE:Europe/Berlin
${icsEvents}
END:VCALENDAR`;

      const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `kalender_${gemeinde}_${new Date().toISOString().split('T')[0]}.ics`;
      link.click();
    });
    
    setShowCalendarExport(false);
    alert(`${gemeinden.length} Kalender-Dateien wurden heruntergeladen (eine pro Gemeinde).`);
  };

  const getDaysUntilDue = (dueDate) => {
    if (!dueDate) return null;
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due - today;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const getDaysBetweenDates = (startDate, endDate) => {
    if (!startDate || !endDate) return null;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = end - start;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const getProcessingTime = (permit) => {
    if (permit.beantragtAm && permit.genehmigtAm) {
      return getDaysBetweenDates(permit.beantragtAm, permit.genehmigtAm);
    } else if (permit.beantragtAm && !permit.genehmigtAm) {
      return getDaysBetweenDates(permit.beantragtAm, new Date().toISOString().split('T')[0]);
    }
    return null;
  };

  const getDelayDays = (permit) => {
    if (!permit.beantragtAm && permit.faelligkeitsdatum) {
      const days = getDaysUntilDue(permit.faelligkeitsdatum);
      if (days !== null && days < 0) {
        return Math.abs(days);
      }
    }
    return null;
  };

  const exportToCSV = () => {
    const headers = ['Typ', 'Tracking-Nr', 'DP', 'POP', 'BB/BH/AC', 'Ausführung von', 'Ausführung bis', 'Beschreibung', 'Gemeinde', 'Bearbeiter', 'Status', 
      'Fällig', 'Beantragt', '1. Rückmeldung', '1. Überarbeitung', '2. Rückmeldung', 
      '2. Überarbeitung', 'Genehmigt', 'Notizen'];
    const rows = permits.map(p => [
      p.typ, p.trackingNummer, p.dp, p.pop, p.bbBhAc, p.ausfuehrungVon || '', p.ausfuehrungBis || '', p.beschreibung, p.gemeinde, p.bearbeiter,
      STATUSES.find(s => s.id === p.status)?.label,
      p.faelligkeitsdatum, p.beantragtAm, p.ersteRueckmeldungAm, p.ersteUeberarbeitungAm,
      p.zweiteRueckmeldungAm, p.zweiteUeberarbeitungAm, p.genehmigtAm, p.notizen
    ]);
    const csv = [headers.join(';'), ...rows.map(r => r.map(c => `"${c}"`).join(';'))].join('\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `genehmigungen_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const addPermit = () => {
    const bearbeiterName = document.getElementById('bearbeiter').value;
    const newP = {
      typ: document.getElementById('typ').value,
      trackingNummer: document.getElementById('trackingNummer').value,
      dp: document.getElementById('dp').value,
      pop: document.getElementById('pop').value,
      bbBhAc: document.getElementById('bbBhAc').value,
      beschreibung: document.getElementById('beschreibung').value,
      gemeinde: document.getElementById('gemeinde').value,
      bearbeiter: bearbeiterName,
      email: getBearbeiterEmail(bearbeiterName),
      faelligkeitsdatum: document.getElementById('faelligkeitsdatum').value,
      beantragtAm: document.getElementById('beantragtAm').value,
      ausfuehrungVon: document.getElementById('ausfuehrungVon')?.value || '',
      ausfuehrungBis: document.getElementById('ausfuehrungBis')?.value || '',
      ersteRueckmeldungAm: '', ersteUeberarbeitungAm: '',
      zweiteRueckmeldungAm: '', zweiteUeberarbeitungAm: '', genehmigtAm: '',
      notizen: '', status: 'beantragt', id: Date.now(),
      unterlagen: {},
      verlaengerungen: []
    };
    if (newP.typ && newP.trackingNummer && newP.dp && newP.pop && newP.bbBhAc && newP.gemeinde && newP.bearbeiter) {
      setPermits([...permits, newP]);
      setShowAddForm(false);
    } else {
      alert('Bitte füllen Sie alle Pflichtfelder aus!');
    }
  };

  const updatePermit = (id, field, value) => {
    setPermits(permits.map(p => p.id === id ? {...p, [field]: value} : p));
  };

  const updateUnterlage = (permitId, unterlageName, field, value) => {
    setPermits(permits.map(p => {
      if (p.id === permitId) {
        const unterlagen = p.unterlagen || {};
        return {
          ...p,
          unterlagen: {
            ...unterlagen,
            [unterlageName]: {
              ...(unterlagen[unterlageName] || {}),
              [field]: value
            }
          }
        };
      }
      return p;
    }));
  };

  const updateVorbegehungsTermin = (permitId, field, value) => {
    setPermits(permits.map(p => {
      if (p.id === permitId) {
        return {
          ...p,
          vorbegehungsTermin: {
            ...(p.vorbegehungsTermin || { status: 'nicht_notwendig', datum: '', kommentar: '' }),
            [field]: value
          }
        };
      }
      return p;
    }));
  };

  const getUnterlagenForType = (typ) => {
    return UNTERLAGEN_CONFIG[typ] || [];
  };

  let filteredPermits = permits;
  if (filterBearbeiter !== 'alle') filteredPermits = filteredPermits.filter(p => p.bearbeiter === filterBearbeiter);
  if (filterGemeinde !== 'alle') filteredPermits = filteredPermits.filter(p => p.gemeinde === filterGemeinde);

  const overduePermits = permits.filter(p => {
    if (p.status === 'genehmigt' || p.status === 'abgelehnt') return false;
    const days = getDaysUntilDue(p.faelligkeitsdatum);
    return days !== null && days < 0;
  });

  const vaoWarnungen = getVAOWarnungen();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Admin Login Modal */}
        {showAdminLogin && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full">
              <h3 className="text-lg font-semibold mb-4">Admin-Login</h3>
              <p className="text-sm text-slate-600 mb-4">
                Bitte geben Sie das Admin-Passwort ein, um erweiterte Funktionen freizuschalten.
              </p>
              <input
                type="password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAdminLogin()}
                placeholder="Passwort eingeben"
                className="w-full px-4 py-2 border rounded-lg mb-4"
                autoFocus
              />
              <div className="flex gap-2">
                <button
                  onClick={handleAdminLogin}
                  className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                  Anmelden
                </button>
                <button
                  onClick={() => {
                    setShowAdminLogin(false);
                    setAdminPassword('');
                  }}
                  className="flex-1 bg-slate-200 px-4 py-2 rounded-lg hover:bg-slate-300">
                  Abbrechen
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Bearbeiter hinzufügen Modal */}
        {showAddBearbeiter && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full">
              <h3 className="text-lg font-semibold mb-4">Neue/r Bearbeiter*in hinzufügen</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Name *</label>
                  <input
                    type="text"
                    value={neuerBearbeiter.name}
                    onChange={(e) => setNeuerBearbeiter({...neuerBearbeiter, name: e.target.value})}
                    placeholder="z.B. Max Mustermann"
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">E-Mail *</label>
                  <input
                    type="email"
                    value={neuerBearbeiter.email}
                    onChange={(e) => setNeuerBearbeiter({...neuerBearbeiter, email: e.target.value})}
                    placeholder="z.B. max.mustermann@beispiel.de"
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <button
                  onClick={addBearbeiter}
                  className="flex-1 bg-cyan-600 text-white px-4 py-2 rounded-lg hover:bg-cyan-700">
                  Hinzufügen
                </button>
                <button
                  onClick={() => {
                    setShowAddBearbeiter(false);
                    setNeuerBearbeiter({ name: '', email: '' });
                  }}
                  className="flex-1 bg-slate-200 px-4 py-2 rounded-lg hover:bg-slate-300">
                  Abbrechen
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-800 mb-2">Genehmigungs-Tracker</h1>
              <p className="text-slate-600">Übersicht aller Genehmigungsanträge</p>
            </div>
            <div className="flex items-center gap-3">
              {isAdmin ? (
                <div className="flex items-center gap-3">
                  <span className="text-sm text-green-700 bg-green-100 px-3 py-1 rounded-full font-medium">
                    👤 Admin-Modus (Silvia Lenz)
                  </span>
                  <button
                    onClick={handleAdminLogout}
                    className="text-sm text-slate-600 hover:text-slate-800 underline">
                    Abmelden
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowAdminLogin(true)}
                  className="text-sm bg-slate-200 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-300">
                  🔒 Admin-Login
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="flex gap-4 mb-6 flex-wrap">
          <button onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            <Plus size={20} /> Neue Genehmigung
          </button>
          {isAdmin && (
            <button onClick={() => setShowAddBearbeiter(!showAddBearbeiter)}
              className="flex items-center gap-2 bg-cyan-600 text-white px-4 py-2 rounded-lg hover:bg-cyan-700">
              <User size={20} /> Bearbeiter*in hinzufügen
            </button>
          )}
          <button onClick={exportToCSV}
            className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
            <Download size={20} /> Export CSV
          </button>
          <button onClick={() => setShowCalendarExport(!showCalendarExport)}
            className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700">
            <CalendarDays size={20} /> Kalender Export
          </button>
          <button onClick={() => setShowNotifications(!showNotifications)}
            className="relative flex items-center gap-2 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700">
            <Bell size={20} /> Benachrichtigungen
            {(overduePermits.length > 0 || vaoWarnungen.length > 0) && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
                {overduePermits.length + vaoWarnungen.length}
              </span>
            )}
          </button>
          <select value={filterGemeinde} onChange={(e) => setFilterGemeinde(e.target.value)}
            className="px-4 py-2 border border-slate-300 rounded-lg bg-white">
            {uniqueGemeinden.map(g => <option key={g} value={g}>{g === 'alle' ? 'Alle Gemeinden' : g}</option>)}
          </select>
          <select value={filterBearbeiter} onChange={(e) => setFilterBearbeiter(e.target.value)}
            className="px-4 py-2 border border-slate-300 rounded-lg bg-white">
            {uniqueBearbeiter.map(b => <option key={b} value={b}>{b === 'alle' ? 'Alle Bearbeiter*innen' : b}</option>)}
          </select>
        </div>

        {showCalendarExport && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <CalendarDays size={20} />
              Kalender Export
            </h3>
            <p className="text-sm text-slate-600 mb-4">
              Laden Sie einen Kalender herunter mit allen wichtigen Terminen (Beantragung, Rückmeldungen, Fälligkeiten, Genehmigungen).
              Der Kalender kann in Outlook, Google Calendar, Apple Calendar und andere Programme importiert werden.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Filtern nach</label>
                <select 
                  value={calendarFilter.type}
                  onChange={(e) => setCalendarFilter({...calendarFilter, type: e.target.value, value: 'alle'})}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg">
                  <option value="gemeinde">Gemeinde</option>
                  <option value="bearbeiter">Bearbeiter*in</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  {calendarFilter.type === 'gemeinde' ? 'Gemeinde wählen' : 'Bearbeiter*in wählen'}
                </label>
                <select 
                  value={calendarFilter.value}
                  onChange={(e) => setCalendarFilter({...calendarFilter, value: e.target.value})}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg">
                  <option value="alle">Alle</option>
                  {calendarFilter.type === 'gemeinde' 
                    ? uniqueGemeinden.filter(g => g !== 'alle').map(g => <option key={g} value={g}>{g}</option>)
                    : uniqueBearbeiter.filter(b => b !== 'alle').map(b => <option key={b} value={b}>{b}</option>)
                  }
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Ansicht</label>
                <select 
                  value={calendarFilter.interval}
                  onChange={(e) => setCalendarFilter({...calendarFilter, interval: e.target.value})}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg">
                  <option value="weekly">Wöchentlich</option>
                  <option value="monthly">Monatlich</option>
                  <option value="yearly">Jährlich</option>
                </select>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={generateICS}
                className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700">
                <Download size={16} className="inline mr-2" />
                Kalender herunterladen (.ics)
              </button>
              {calendarFilter.type === 'gemeinde' && (
                <button onClick={generateAllGemeindenICS}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
                  <Download size={16} className="inline mr-2" />
                  Alle Gemeinden einzeln exportieren
                </button>
              )}
              <button onClick={() => setShowCalendarExport(false)}
                className="bg-slate-200 px-4 py-2 rounded-lg hover:bg-slate-300">
                Abbrechen
              </button>
            </div>
          </div>
        )}

        {showNotifications && (overduePermits.length > 0 || vaoWarnungen.length > 0) && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h3 className="text-lg font-semibold mb-4 text-red-600">Benachrichtigungen</h3>
            
            {vaoWarnungen.length > 0 && (
              <div className="mb-4">
                <h4 className="text-orange-600 font-semibold mb-2 flex items-center gap-2">
                  <AlertTriangle size={18} />
                  VAO Gültigkeiten ({vaoWarnungen.length})
                </h4>
                {vaoWarnungen.map(p => {
                  const warnung = getVAOWarnung(p);
                  const gueltigkeit = getAktuelleGueltigkeitVAO(p);
                  return (
                    <div key={p.id} className={`border rounded p-3 mb-2 ${
                      warnung.typ === 'abgelaufen' ? 'bg-red-50 border-red-200' : 'bg-orange-50 border-orange-200'
                    }`}>
                      <p className={`font-semibold ${warnung.typ === 'abgelaufen' ? 'text-red-900' : 'text-orange-900'}`}>
                        {p.typ} - {p.trackingNummer}
                      </p>
                      <p className="text-sm">
                        {p.gemeinde} • {p.bearbeiter}
                      </p>
                      {gueltigkeit && (
                        <p className={`text-sm font-medium mt-1 ${warnung.typ === 'abgelaufen' ? 'text-red-700' : 'text-orange-700'}`}>
                          Gültigkeit: {new Date(gueltigkeit.von).toLocaleDateString('de-DE')} - {new Date(gueltigkeit.bis).toLocaleDateString('de-DE')}
                        </p>
                      )}
                      <p className={`text-sm font-bold mt-1 ${warnung.typ === 'abgelaufen' ? 'text-red-600' : 'text-orange-600'}`}>
                        {warnung.typ === 'abgelaufen' 
                          ? `⚠️ ABGELAUFEN seit ${warnung.tage} Tagen!` 
                          : `⏰ Läuft in ${warnung.tage} ${warnung.tage === 1 ? 'Tag' : 'Tagen'} ab!`}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
            
            {overduePermits.length > 0 && (
              <div>
                <h4 className="text-red-600 font-semibold mb-2">Überfällige Genehmigungen ({overduePermits.length})</h4>
                {overduePermits.map(p => (
                  <div key={p.id} className="bg-red-50 border border-red-200 rounded p-3 mb-2">
                    <p className="font-semibold">{p.typ} - {p.trackingNummer}</p>
                    <p className="text-sm">{p.gemeinde} • {p.bearbeiter} • Fällig: {new Date(p.faelligkeitsdatum).toLocaleDateString('de-DE')}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {showAddForm && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h3 className="text-lg font-semibold mb-4">Neue Genehmigung</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Typ *</label>
                <select id="typ" className="w-full px-4 py-2 border rounded-lg">
                  <option value="">Wählen...</option>
                  {GENEHMIGUNGSTYPEN.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Tracking-Nummer *</label>
                <input id="trackingNummer" type="text" placeholder="AG-2024-001" className="w-full px-4 py-2 border rounded-lg" required/>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">DP *</label>
                <input 
                  id="dp" 
                  type="text" 
                  placeholder="DP001" 
                  maxLength="5"
                  pattern="DP[0-9]{3}"
                  className="w-full px-4 py-2 border rounded-lg" 
                  required
                />
                <p className="text-xs text-slate-500 mt-1">Format: DP + 3 Ziffern (z.B. DP001)</p>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">POP *</label>
                <input id="pop" type="text" placeholder="POP-456" className="w-full px-4 py-2 border rounded-lg" required/>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">BB/BH/AC *</label>
                <input id="bbBhAc" type="text" placeholder="BB-789" className="w-full px-4 py-2 border rounded-lg" required/>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Gemeinde *</label>
                <input id="gemeinde" type="text" className="w-full px-4 py-2 border rounded-lg"/>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Bearbeiter*in *</label>
                <select 
                  id="bearbeiter"
                  className="w-full px-4 py-2 border rounded-lg">
                  <option value="">Wählen...</option>
                  {bearbeiterList.map(b => <option key={b.name} value={b.name}>{b.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">E-Mail (automatisch)</label>
                <input 
                  id="email" 
                  type="email"
                  disabled
                  className="w-full px-4 py-2 border rounded-lg bg-slate-100 text-slate-600"
                  placeholder="Wird automatisch ausgefüllt"
                />
              </div>
              {isAdmin && (
                <>
                  <div>
                    <label className="block text-sm font-medium mb-1">Ausführung von</label>
                    <input 
                      id="ausfuehrungVon" 
                      type="date"
                      className="w-full px-4 py-2 border rounded-lg"/>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Ausführung bis</label>
                    <input 
                      id="ausfuehrungBis" 
                      type="date"
                      className="w-full px-4 py-2 border rounded-lg"/>
                  </div>
                </>
              )}
              {!isAdmin && (
                <>
                  <div>
                    <label className="block text-sm font-medium mb-1">Ausführung von (nur Admin)</label>
                    <input id="ausfuehrungVon" type="date" disabled className="w-full px-4 py-2 border rounded-lg bg-slate-100 cursor-not-allowed"/>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Ausführung bis (nur Admin)</label>
                    <input id="ausfuehrungBis" type="date" disabled className="w-full px-4 py-2 border rounded-lg bg-slate-100 cursor-not-allowed"/>
                  </div>
                </>
              )}
              <div>
                <label className="block text-sm font-medium mb-1">Fälligkeitsdatum</label>
                <input id="faelligkeitsdatum" type="date" className="w-full px-4 py-2 border rounded-lg"/>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Beantragt am</label>
                <input id="beantragtAm" type="date" className="w-full px-4 py-2 border rounded-lg"/>
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium mb-1">Beschreibung</label>
                <input 
                  id="beschreibung" 
                  type="text"
                  className="w-full px-4 py-2 border rounded-lg"/>
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <button onClick={addPermit} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Hinzufügen</button>
              <button onClick={() => setShowAddForm(false)} className="bg-slate-200 px-4 py-2 rounded-lg">Abbrechen</button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {STATUSES.map(status => (
            <div key={status.id} className="bg-white rounded-lg shadow-md p-4">
              <div className="flex items-center gap-2 mb-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${status.color}`}>{status.label}</span>
                <span className="text-slate-500 text-sm">({filteredPermits.filter(p => p.status === status.id).length})</span>
              </div>
              <div className="space-y-3">
                {filteredPermits.filter(p => p.status === status.id).map(permit => {
                  const days = getDaysUntilDue(permit.faelligkeitsdatum);
                  const isOverdue = days !== null && days < 0;
                  const isUrgent = days !== null && days >= 0 && days <= 3;
                  const processingTime = getProcessingTime(permit);
                  const delayDays = getDelayDays(permit);
                  
                  return (
                    <div key={permit.id} className={`rounded-lg p-4 border ${isOverdue ? 'bg-red-50 border-red-300' : isUrgent ? 'bg-orange-50 border-orange-300' : 'bg-slate-50 border-slate-200'}`}>
                      <div className="mb-2">
                        <span className="inline-block bg-slate-700 text-white text-xs px-2 py-1 rounded">{permit.typ}</span>
                      </div>
                      <div className="mb-2">
                        <p className="font-semibold text-sm">{permit.trackingNummer}</p>
                        {permit.beschreibung && <p className="text-xs text-slate-600">{permit.beschreibung}</p>}
                        <div className="mt-1 text-xs text-slate-500">
                          <span className="font-medium">DP:</span> {permit.dp} | <span className="font-medium">POP:</span> {permit.pop}
                        </div>
                      </div>
                      
                      {processingTime !== null && (
                        <div className="bg-white rounded p-2 mb-2 text-xs">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-slate-600">
                              {permit.genehmigtAm ? 'Bearbeitungsdauer:' : 'In Bearbeitung seit:'}
                            </span>
                            <span className={`font-bold ${permit.genehmigtAm ? 'text-green-700' : 'text-blue-700'}`}>
                              {processingTime} {processingTime === 1 ? 'Tag' : 'Tage'}
                            </span>
                          </div>
                          {delayDays !== null && (
                            <div className="flex items-center justify-between">
                              <span className="text-slate-600">Verspätung:</span>
                              <span className="font-bold text-red-700">{delayDays} {delayDays === 1 ? 'Tag' : 'Tage'}</span>
                            </div>
                          )}
                        </div>
                      )}
                      
                      <div className="space-y-1 text-xs text-slate-600 mb-3">
                        <div className="flex items-center gap-2"><MapPin size={12}/> {permit.gemeinde}</div>
                        <div className="flex items-center gap-2"><User size={12}/> {permit.bearbeiter}</div>
                        {permit.faelligkeitsdatum && (
                          <div>
                            {editingFaelligkeit === permit.id && isAdmin ? (
                              <div className="bg-red-50 px-2 py-2 rounded border border-red-300 space-y-2">
                                <label className="block text-xs font-medium text-red-900 mb-1">Fälligkeitsdatum:</label>
                                <input
                                  type="date"
                                  value={permit.faelligkeitsdatum}
                                  onChange={(e) => updatePermit(permit.id, 'faelligkeitsdatum', e.target.value)}
                                  className="w-full px-2 py-1 text-xs border rounded"
                                />
                                <button
                                  onClick={() => setEditingFaelligkeit(null)}
                                  className="text-xs bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700">
                                  Fertig
                                </button>
                              </div>
                            ) : (
                              <div 
                                onClick={() => isAdmin && setEditingFaelligkeit(permit.id)}
                                className={`flex items-center gap-2 font-semibold ${isOverdue ? 'text-red-600' : isUrgent ? 'text-orange-600' : ''} ${isAdmin ? 'cursor-pointer hover:bg-slate-50 rounded px-1' : ''}`}>
                                <AlertTriangle size={12}/>
                                <span>
                                  Fällig: {new Date(permit.faelligkeitsdatum).toLocaleDateString('de-DE')}
                                  {days !== null && ` (${isOverdue ? `${Math.abs(days)} Tage überfällig` : `${days} Tage`})`}
                                </span>
                                {isAdmin && <Edit2 size={10}/>}
                              </div>
                            )}
                          </div>
                        )}
                        {!permit.faelligkeitsdatum && isAdmin && (
                          <button
                            onClick={() => setEditingFaelligkeit(permit.id)}
                            className="flex items-center gap-2 text-xs text-red-600 hover:text-red-800">
                            <AlertTriangle size={12}/>
                            <span>Fälligkeitsdatum hinzufügen</span>
                          </button>
                        )}
                        {permit.beantragtAm && (
                          <div className="flex items-center gap-2">
                            <Calendar size={12}/>
                            Beantragt: {new Date(permit.beantragtAm).toLocaleDateString('de-DE')}
                          </div>
                        )}
                        {permit.ausfuehrungVon && permit.ausfuehrungBis && (
                          <div className="bg-blue-50 border border-blue-200 rounded p-2 mt-2">
                            <p className="font-medium text-blue-900 mb-1">Ausführungszeitraum:</p>
                            <p className="text-xs">
                              {new Date(permit.ausfuehrungVon).toLocaleDateString('de-DE')} - {new Date(permit.ausfuehrungBis).toLocaleDateString('de-DE')}
                            </p>
                          </div>
                        )}
                        {isVAO(permit.typ) && (() => {
                          const gueltigkeit = getAktuelleGueltigkeitVAO(permit);
                          const warnung = getVAOWarnung(permit);
                          if (!gueltigkeit) return null;
                          return (
                            <div className={`p-2 rounded border mt-1 ${
                              warnung?.typ === 'abgelaufen' ? 'bg-red-100 border-red-300' :
                              warnung?.typ === 'bald_abgelaufen' ? 'bg-orange-100 border-orange-300' :
                              'bg-green-50 border-green-200'
                            }`}>
                              <div className="flex items-center gap-1 mb-1">
                                <FileText size={12} className={
                                  warnung?.typ === 'abgelaufen' ? 'text-red-700' :
                                  warnung?.typ === 'bald_abgelaufen' ? 'text-orange-700' :
                                  'text-green-700'
                                }/>
                                <span className={`font-semibold ${
                                  warnung?.typ === 'abgelaufen' ? 'text-red-900' :
                                  warnung?.typ === 'bald_abgelaufen' ? 'text-orange-900' :
                                  'text-green-900'
                                }`}>
                                  VAO Gültigkeit
                                </span>
                              </div>
                              <p className="text-xs">
                                {new Date(gueltigkeit.von).toLocaleDateString('de-DE')} - {new Date(gueltigkeit.bis).toLocaleDateString('de-DE')}
                              </p>
                              <p className="text-xs mt-1">
                                {gueltigkeit.anzahlVerlaengerungen > 0 && (
                                  <span className="font-medium">
                                    {gueltigkeit.anzahlVerlaengerungen}x verlängert
                                  </span>
                                )}
                              </p>
                              {warnung && (
                                <p className={`text-xs font-bold mt-1 ${
                                  warnung.typ === 'abgelaufen' ? 'text-red-700' : 'text-orange-700'
                                }`}>
                                  {warnung.typ === 'abgelaufen' 
                                    ? `⚠️ ABGELAUFEN!` 
                                    : `⏰ Läuft in ${warnung.tage} ${warnung.tage === 1 ? 'Tag' : 'Tagen'} ab`}
                                </p>
                              )}
                            </div>
                          );
                        })()}
                      </div>

                      <button
                        onClick={() => setExpandedDates({...expandedDates, [permit.id]: !expandedDates[permit.id]})}
                        className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800 mb-2">
                        {expandedDates[permit.id] ? <ChevronUp size={14}/> : <ChevronDown size={14}/>}
                        Zeitverlauf {expandedDates[permit.id] ? 'ausblenden' : 'anzeigen'}
                      </button>

                      {expandedDates[permit.id] && (
                        <div className="bg-white p-2 rounded border text-xs space-y-2 mb-2">
                          <div className={`transition-opacity ${permit.beantragtAm ? 'opacity-100' : 'opacity-40'}`}>
                            <label className={`font-medium ${permit.beantragtAm ? 'text-slate-700' : 'text-slate-400'}`}>Beantragt am:</label>
                            <input type="date" value={permit.beantragtAm} onChange={(e) => updatePermit(permit.id, 'beantragtAm', e.target.value)}
                              className="w-full mt-1 px-2 py-1 border rounded"/>
                          </div>
                          <div className={`transition-opacity ${permit.ersteRueckmeldungAm ? 'opacity-100' : 'opacity-40'}`}>
                            <label className={`font-medium ${permit.ersteRueckmeldungAm ? 'text-slate-700' : 'text-slate-400'}`}>1. Rückmeldung am:</label>
                            <input type="date" value={permit.ersteRueckmeldungAm} onChange={(e) => updatePermit(permit.id, 'ersteRueckmeldungAm', e.target.value)}
                              className="w-full mt-1 px-2 py-1 border rounded"/>
                          </div>
                          <div className={`transition-opacity ${permit.ersteUeberarbeitungAm ? 'opacity-100' : 'opacity-40'}`}>
                            <label className={`font-medium ${permit.ersteUeberarbeitungAm ? 'text-slate-700' : 'text-slate-400'}`}>Überarbeitet am:</label>
                            <input type="date" value={permit.ersteUeberarbeitungAm} onChange={(e) => updatePermit(permit.id, 'ersteUeberarbeitungAm', e.target.value)}
                              className="w-full mt-1 px-2 py-1 border rounded"/>
                          </div>
                          <div className={`transition-opacity ${permit.zweiteRueckmeldungAm ? 'opacity-100' : 'opacity-40'}`}>
                            <label className={`font-medium ${permit.zweiteRueckmeldungAm ? 'text-slate-700' : 'text-slate-400'}`}>2. Rückmeldung am:</label>
                            <input type="date" value={permit.zweiteRueckmeldungAm} onChange={(e) => updatePermit(permit.id, 'zweiteRueckmeldungAm', e.target.value)}
                              className="w-full mt-1 px-2 py-1 border rounded"/>
                          </div>
                          <div className={`transition-opacity ${permit.zweiteUeberarbeitungAm ? 'opacity-100' : 'opacity-40'}`}>
                            <label className={`font-medium ${permit.zweiteUeberarbeitungAm ? 'text-slate-700' : 'text-slate-400'}`}>Erneut überarbeitet am:</label>
                            <input type="date" value={permit.zweiteUeberarbeitungAm} onChange={(e) => updatePermit(permit.id, 'zweiteUeberarbeitungAm', e.target.value)}
                              className="w-full mt-1 px-2 py-1 border rounded"/>
                          </div>
                          <div className={`transition-opacity ${permit.genehmigtAm ? 'opacity-100' : 'opacity-40'}`}>
                            <label className={`font-medium ${permit.genehmigtAm ? 'text-slate-700' : 'text-slate-400'}`}>Genehmigt am:</label>
                            <input type="date" value={permit.genehmigtAm} onChange={(e) => updatePermit(permit.id, 'genehmigtAm', e.target.value)}
                              className="w-full mt-1 px-2 py-1 border rounded"/>
                          </div>
                        </div>
                      )}

                      {(getUnterlagenForType(permit.typ).length > 0 || true) && (
                        <div className="mb-2">
                          <button
                            onClick={() => setExpandedUnterlagen({...expandedUnterlagen, [permit.id]: !expandedUnterlagen[permit.id]})}
                            className="flex items-center gap-1 text-xs text-indigo-600 hover:text-indigo-800 mb-2">
                            {expandedUnterlagen[permit.id] ? <ChevronUp size={14}/> : <ChevronDown size={14}/>}
                            Erforderliche Unterlagen {expandedUnterlagen[permit.id] ? 'ausblenden' : 'anzeigen'}
                          </button>

                          {expandedUnterlagen[permit.id] && (
                            <div className="bg-white p-2 rounded border text-xs space-y-2">
                              <div className={`border-2 rounded p-2 mb-3 transition-colors ${
                                permit.vorbegehungsTermin?.status === 'nicht_notwendig' 
                                  ? 'bg-slate-50 border-slate-200 opacity-50' 
                                  : 'bg-blue-50 border-blue-200'
                              }`}>
                                <p className={`font-semibold mb-2 flex items-center gap-1 ${
                                  permit.vorbegehungsTermin?.status === 'nicht_notwendig'
                                    ? 'text-slate-400'
                                    : 'text-blue-900'
                                }`}>
                                  <Calendar size={14} />
                                  Vorbegehungstermin
                                </p>
                                <div className="grid grid-cols-2 gap-2 mb-2">
                                  <div>
                                    <label className="block text-slate-600 mb-1">Status:</label>
                                    <select
                                      value={permit.vorbegehungsTermin?.status || 'nicht_notwendig'}
                                      onChange={(e) => updateVorbegehungsTermin(permit.id, 'status', e.target.value)}
                                      className="w-full px-2 py-1 border rounded text-xs">
                                      {VORBEGEHUNGSTERMIN_STATUS.map(s => (
                                        <option key={s.id} value={s.id}>{s.label}</option>
                                      ))}
                                    </select>
                                  </div>
                                  <div>
                                    <label className="block text-slate-600 mb-1">Termin am:</label>
                                    <input
                                      type="date"
                                      value={permit.vorbegehungsTermin?.datum || ''}
                                      onChange={(e) => updateVorbegehungsTermin(permit.id, 'datum', e.target.value)}
                                      disabled={permit.vorbegehungsTermin?.status === 'nicht_notwendig'}
                                      className="w-full px-2 py-1 border rounded text-xs disabled:bg-slate-100"
                                    />
                                  </div>
                                </div>
                                <div className="mb-2">
                                  <span className={`inline-block px-2 py-0.5 rounded text-xs ${
                                    VORBEGEHUNGSTERMIN_STATUS.find(s => s.id === (permit.vorbegehungsTermin?.status || 'nicht_notwendig'))?.color
                                  }`}>
                                    {VORBEGEHUNGSTERMIN_STATUS.find(s => s.id === (permit.vorbegehungsTermin?.status || 'nicht_notwendig'))?.label}
                                  </span>
                                </div>
                                <div>
                                  <label className="block text-slate-600 mb-1 font-medium">Kommentar / Wichtige Punkte:</label>
                                  <textarea
                                    value={permit.vorbegehungsTermin?.kommentar || ''}
                                    onChange={(e) => updateVorbegehungsTermin(permit.id, 'kommentar', e.target.value)}
                                    placeholder="Zusammenfassung wichtiger Punkte aus dem Termin..."
                                    className="w-full px-2 py-1 border rounded text-xs"
                                    rows="3"
                                  />
                                </div>
                              </div>

                              {getUnterlagenForType(permit.typ).length > 0 && (
                                <>
                                  <p className="font-semibold text-slate-700 mb-2">Status der Unterlagen:</p>
                                  {getUnterlagenForType(permit.typ).map(unterlage => {
                                const unterlagenData = permit.unterlagen?.[unterlage] || { status: 'nicht_notwendig', datum: '', datumBis: '' };
                                const isDatumVonBis = unterlage === 'Datum von - bis';
                                const istNichtNotwendig = unterlagenData.status === 'nicht_notwendig';
                                
                                return (
                                  <div key={unterlage} className={`border-b border-slate-200 pb-2 last:border-b-0 transition-opacity ${
                                    istNichtNotwendig ? 'opacity-40' : 'opacity-100'
                                  }`}>
                                    <p className={`font-medium mb-1 ${
                                      istNichtNotwendig ? 'text-slate-400' : 'text-slate-700'
                                    }`}>{unterlage}</p>
                                    
                                    {isDatumVonBis ? (
                                      <div className="grid grid-cols-2 gap-2">
                                        <div>
                                          <label className={`block mb-1 ${
                                            istNichtNotwendig ? 'text-slate-400' : 'text-slate-600'
                                          }`}>Von:</label>
                                          <input
                                            type="date"
                                            value={unterlagenData.datum}
                                            onChange={(e) => updateUnterlage(permit.id, unterlage, 'datum', e.target.value)}
                                            className="w-full px-2 py-1 border rounded text-xs"
                                          />
                                        </div>
                                        <div>
                                          <label className={`block mb-1 ${
                                            istNichtNotwendig ? 'text-slate-400' : 'text-slate-600'
                                          }`}>Bis:</label>
                                          <input
                                            type="date"
                                            value={unterlagenData.datumBis || ''}
                                            onChange={(e) => updateUnterlage(permit.id, unterlage, 'datumBis', e.target.value)}
                                            className="w-full px-2 py-1 border rounded text-xs"
                                          />
                                        </div>
                                      </div>
                                    ) : (
                                      <>
                                        <div className="grid grid-cols-2 gap-2">
                                          <div>
                                            <label className={`block mb-1 ${
                                              istNichtNotwendig ? 'text-slate-400' : 'text-slate-600'
                                            }`}>Status:</label>
                                            <select
                                              value={unterlagenData.status}
                                              onChange={(e) => updateUnterlage(permit.id, unterlage, 'status', e.target.value)}
                                              className="w-full px-2 py-1 border rounded text-xs">
                                              {UNTERLAGEN_STATUS.map(s => (
                                                <option key={s.id} value={s.id}>{s.label}</option>
                                              ))}
                                            </select>
                                          </div>
                                          <div>
                                            <label className={`block mb-1 ${
                                              istNichtNotwendig ? 'text-slate-400' : 'text-slate-600'
                                            }`}>
                                              {unterlagenData.status === 'in_bearbeitung' ? 'Beantragt am:' : 
                                               unterlagenData.status === 'erhalten' ? 'Erhalten am:' : 'Datum:'}
                                            </label>
                                            <input
                                              type="date"
                                              value={unterlagenData.datum}
                                              onChange={(e) => updateUnterlage(permit.id, unterlage, 'datum', e.target.value)}
                                              disabled={unterlagenData.status === 'nicht_notwendig'}
                                              className="w-full px-2 py-1 border rounded text-xs disabled:bg-slate-100"
                                            />
                                          </div>
                                        </div>
                                        <div className="mt-1">
                                          <span className={`inline-block px-2 py-0.5 rounded text-xs ${
                                            UNTERLAGEN_STATUS.find(s => s.id === unterlagenData.status)?.color || 'bg-slate-200'
                                          }`}>
                                            {UNTERLAGEN_STATUS.find(s => s.id === unterlagenData.status)?.label}
                                          </span>
                                        </div>
                                      </>
                                    )}
                                  </div>
                                );
                              })}
                                </>
                              )}
                            </div>
                          )}
                        </div>
                      )}

                      {isVAO(permit.typ) && (
                        <div className="mb-2">
                          <button
                            onClick={() => setExpandedVerlaengerungen({...expandedVerlaengerungen, [permit.id]: !expandedVerlaengerungen[permit.id]})}
                            className="flex items-center gap-1 text-xs text-orange-600 hover:text-orange-800 mb-2">
                            {expandedVerlaengerungen[permit.id] ? <ChevronUp size={14}/> : <ChevronDown size={14}/>}
                            VAO Verlängerungen ({(permit.verlaengerungen || []).length}) {expandedVerlaengerungen[permit.id] ? 'ausblenden' : 'anzeigen'}
                          </button>

                          {expandedVerlaengerungen[permit.id] && (
                            <div className="bg-white p-2 rounded border text-xs space-y-2">
                              <div className="flex items-center justify-between mb-2">
                                <p className="font-semibold text-slate-700">Verlängerungen der VAO</p>
                                <button
                                  onClick={() => addVerlaengerung(permit.id)}
                                  className="bg-orange-600 text-white px-2 py-1 rounded hover:bg-orange-700 text-xs flex items-center gap-1">
                                  <Plus size={12} />
                                  Verlängerung hinzufügen
                                </button>
                              </div>

                              {(permit.verlaengerungen || []).length === 0 ? (
                                <p className="text-slate-500 text-center py-2">Noch keine Verlängerungen</p>
                              ) : (
                                <div className="space-y-3">
                                  {permit.verlaengerungen.map((verl, index) => (
                                    <div key={verl.id} className="bg-orange-50 border border-orange-200 rounded p-2">
                                      <div className="flex items-center justify-between mb-2">
                                        <p className="font-semibold text-orange-900">Verlängerung #{index + 1}</p>
                                        {isAdmin && (
                                          <button
                                            onClick={() => deleteVerlaengerung(permit.id, verl.id)}
                                            className="text-red-600 hover:text-red-800">
                                            <X size={14} />
                                          </button>
                                        )}
                                      </div>
                                      <div className="grid grid-cols-2 gap-2">
                                        <div>
                                          <label className="block text-slate-600 mb-1">Beantragt am:</label>
                                          <input
                                            type="date"
                                            value={verl.beantragtAm}
                                            onChange={(e) => updateVerlaengerung(permit.id, verl.id, 'beantragtAm', e.target.value)}
                                            className="w-full px-2 py-1 border rounded"
                                          />
                                        </div>
                                        <div>
                                          <label className="block text-slate-600 mb-1">Genehmigt am:</label>
                                          <input
                                            type="date"
                                            value={verl.genehmigtAm}
                                            onChange={(e) => updateVerlaengerung(permit.id, verl.id, 'genehmigtAm', e.target.value)}
                                            className="w-full px-2 py-1 border rounded"
                                          />
                                        </div>
                                        <div>
                                          <label className="block text-slate-600 mb-1">Neue Frist bis:</label>
                                          <input
                                            type="date"
                                            value={verl.neuesFrist}
                                            onChange={(e) => updateVerlaengerung(permit.id, verl.id, 'neuesFrist', e.target.value)}
                                            className="w-full px-2 py-1 border rounded"
                                          />
                                        </div>
                                        <div>
                                          <label className="block text-slate-600 mb-1">Grund:</label>
                                          <input
                                            type="text"
                                            value={verl.grund}
                                            onChange={(e) => updateVerlaengerung(permit.id, verl.id, 'grund', e.target.value)}
                                            placeholder="z.B. Bauverzögerung"
                                            className="w-full px-2 py-1 border rounded"
                                          />
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      )}

                      {editingNote === permit.id ? (
                        <textarea value={permit.notizen} onChange={(e) => updatePermit(permit.id, 'notizen', e.target.value)}
                          onBlur={() => setEditingNote(null)} autoFocus
                          className="w-full px-2 py-1 text-xs border rounded" rows="2"/>
                      ) : (
                        <div className="mb-2">
                          {permit.notizen ? (
                            <p className="text-xs bg-white p-2 rounded border">{permit.notizen}</p>
                          ) : (
                            <button onClick={() => setEditingNote(permit.id)}
                              className="text-xs text-slate-500 hover:text-slate-700 flex items-center gap-1">
                              <Edit2 size={10}/> Notiz hinzufügen
                            </button>
                          )}
                        </div>
                      )}

                      <div className="flex gap-2 flex-wrap">
                        {permit.status !== 'genehmigt' && (
                          <button onClick={() => updatePermit(permit.id, 'status', 'genehmigt')}
                            className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded hover:bg-green-200 flex items-center gap-1">
                            <Check size={10}/> Genehmigen
                          </button>
                        )}
                        {permit.status === 'beantragt' && (
                          <button onClick={() => updatePermit(permit.id, 'status', 'rueckmeldung')}
                            className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded hover:bg-yellow-200">
                            Rückmeldung
                          </button>
                        )}
                        {(permit.status === 'rueckmeldung' || permit.status === 'ueberarbeitet') && permit.status !== 'genehmigt' && (
                          <button onClick={() => updatePermit(permit.id, 'status', 'ueberarbeitet')}
                            className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded hover:bg-purple-200">
                            Überarbeitet
                          </button>
                        )}
                        {permit.status !== 'abgelehnt' && permit.status !== 'genehmigt' && (
                          <button onClick={() => updatePermit(permit.id, 'status', 'abgelehnt')}
                            className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded hover:bg-red-200 flex items-center gap-1">
                            <X size={10}/> Ablehnen
                          </button>
                        )}
                        <button onClick={() => duplicatePermit(permit)}
                          className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded hover:bg-blue-200 flex items-center gap-1">
                          <Copy size={10}/> Duplizieren
                        </button>
                        {isAdmin && (
                          <button onClick={() => deletePermit(permit.id)}
                            className="text-xs bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700 flex items-center gap-1 ml-auto">
                            <X size={10}/> Löschen
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
