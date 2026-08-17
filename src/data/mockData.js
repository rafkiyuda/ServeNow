// Mock Data aligned strictly with ServeNow_Solution_Draft.docx (COMPFEST 18 BizzIT Case)

export const INITIAL_TICKETS = [
  {
    id: "TKT-8902",
    customer: {
      name: "Budi Santoso",
      email: "budi.santoso@bankmandiri.co.id",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      company: "Bank Mandiri (Enterprise BFSI)",
      tier: "Enterprise Tier",
      ltv: "Rp 450.000.000",
      churnRisk: "HIGH (84%)",
      churnRiskLevel: "danger",
      sentimentScore: 28, // 0 - 100
      totalTickets: 14,
      criticalIncidents: 3
    },
    channel: "whatsapp",
    channelName: "WhatsApp Official",
    category: "Transaksi Pendekatan Sistem (BFSI API)",
    priority: "P1 Critical",
    status: "Open",
    assignedTo: "Agent Sarah (You)",
    slaMinutesLeft: 12,
    createdAt: "10 menit yang lalu",
    messages: [
      {
        id: "m1",
        sender: "customer",
        text: "Halo ServeNow Team, kami dari Bank Mandiri mengalami kendala integrasi API WhatsApp Gateway sejak pukul 14:00. Respon transaksi timeout dan nasabah komplain pesanan verifikasi OTP gagal. Ini sudah komplain ke-3 dalam sebulan!",
        time: "14:15 WIB"
      },
      {
        id: "m2",
        sender: "agent",
        text: "Selamat siang Pak Budi. Mohon maaf sekali atas ketidaknyamanannya. Tim engineering kami sedang mengecek log endpoint gateway Anda.",
        time: "14:18 WIB"
      },
      {
        id: "m3",
        sender: "customer",
        text: "Tolong eskalasi secepatnya ya! Jika SLA terlampaui lagi, pihak direksi kami mempertimbangkan pemutusan kontrak/churn bulan depan.",
        time: "14:22 WIB"
      }
    ],
    copilot: {
      suggestedReply: "Yth. Pak Budi, terima kasih atas informasinya. Saya telah memprioritaskan tiket ini sebagai P1 Critical dan meneruskan log latency ke Lead Engineer BFSI kami. Tim kami sedang melakukan failover ke Server Node 2 lokal Indonesia. Update status akan kami sampaikan setiap 15 menit.",
      autoSummary: "Nasabah Enterprise BFSI (Bank Mandiri) mengalami API timeout OTP WhatsApp sejak 14:00 WIB. Risiko churn tinggi (84%). Agent melakukan penanganan P1 dan koordinasi failover node.",
      sentiment: "Frustrated / Escalation Danger",
      sentimentCode: "frustrated",
      suggestedKB: [
        { id: "kb1", title: "SOP Penanganan Timeout API Gateway BFSI & Compliance Data Residency", relevance: "98%" },
        { id: "kb2", title: "Prosedur Failover Server Node Tier-4 Indonesia", relevance: "92%" }
      ],
      triageReason: "Kata kunci 'API timeout', 'direksi', 'pemutusan kontrak', dan 'komplain ke-3' memicu klasifikasi P1 Critical & Auto-Route ke Agent Senior BFSI."
    }
  },
  {
    id: "TKT-8903",
    customer: {
      name: "Dr. Amanda Putri",
      email: "amanda@halodoc.id",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
      company: "Halodoc Health Services",
      tier: "Growth Tier",
      ltv: "Rp 180.000.000",
      churnRisk: "LOW (12%)",
      churnRiskLevel: "success",
      sentimentScore: 78,
      totalTickets: 5,
      criticalIncidents: 0
    },
    channel: "livechat",
    channelName: "Live WebChat",
    category: "Konfigurasi Agent Workspace",
    priority: "P3 Medium",
    status: "In Progress",
    assignedTo: "Agent Sarah (You)",
    slaMinutesLeft: 45,
    createdAt: "25 menit yang lalu",
    messages: [
      {
        id: "m1",
        sender: "customer",
        text: "Hi ServeNow support! Bisakah bantu panduan menambahkan 15 agent medis baru ke dashboard omnichannel kami hari ini?",
        time: "14:00 WIB"
      }
    ],
    copilot: {
      suggestedReply: "Halo Dr. Amanda! Tentu bisa. Anda dapat menambahkan agent baru secara masal via file CSV di menu Settings > User Management > Bulk Add. Saya sertakan panduan langkah demi langkah di lampiran.",
      autoSummary: "Permintaan panduan penambahan 15 akun agent baru untuk Halodoc. Kategori konfigurasi rutin.",
      sentiment: "Positive / Cooperative",
      sentimentCode: "positive",
      suggestedKB: [
        { id: "kb3", title: "Panduan Bulk User Import & License Add-on", relevance: "95%" }
      ],
      triageReason: "Kategori konfigurasi akun rutin, di-route ke agent pendukung umum."
    }
  },
  {
    id: "TKT-8904",
    customer: {
      name: "Rizky Pratama",
      email: "rizky@traveloka.com",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      company: "Traveloka Indonesia",
      tier: "Enterprise Tier",
      ltv: "Rp 620.000.000",
      churnRisk: "MEDIUM (42%)",
      churnRiskLevel: "warning",
      sentimentScore: 55,
      totalTickets: 22,
      criticalIncidents: 1
    },
    channel: "email",
    channelName: "Email Support",
    category: "Permintaan Fitur Sentiment Analytics (CDP)",
    priority: "P2 High",
    status: "Open",
    assignedTo: "Unassigned",
    slaMinutesLeft: 90,
    createdAt: "1 jam yang lalu",
    messages: [
      {
        id: "m1",
        sender: "customer",
        text: "Tim ServeNow, kami ingin tahu apakah modul ServeNow Insights CDP sudah mendukung Sentiment Analysis otomatis untuk 10.000 chat harian kami?",
        time: "13:30 WIB"
      }
    ],
    copilot: {
      suggestedReply: "Halo Mas Rizky! Ya, ServeNow Insights (Fase 2 Expansion) sudah memiliki fitur Auto QA & Real-time Sentiment Analysis berbasis NLP Bahasa Indonesia dengan akurasi 94%. Kami dapat menjadwalkan sesi demo untuk tim Traveloka.",
      autoSummary: "Inquiry upsell modul ServeNow Insights CDP & Sentiment Analysis untuk skala 10.000 chat/hari.",
      sentiment: "Neutral / Curious",
      sentimentCode: "neutral",
      suggestedKB: [
        { id: "kb4", title: "ServeNow Insights CDP & Sentiment Analytics Datasheet", relevance: "99%" }
      ],
      triageReason: "Permintaan fitur enterprise baru, diklasifikasikan P2 High & di-flag untuk tim Upsell/Sales."
    }
  }
];

export const SUPERVISOR_METRICS = {
  slaCurrent: 94.2, // SLA Target 96%, baseline 78%
  slaBaseline: 78.0,
  slaTarget: 96.0,
  criticalComplaintsCount: 12, // Baseline 43, Target <15
  criticalComplaintsBaseline: 43,
  criticalComplaintsTarget: 15,
  avgHandlingTimeMinutes: 8.4, // baseline 11.2 min (down 25%)
  csatScore: 4.4, // Baseline 3.6, Target >= 4.2
  copilotAdoptionRate: 86.5, // Target >= 70%
  autoQACoverage: 100, // 100% interactions scored automatically
  selfServiceContainment: 52.4, // Target 40-60%
  activeAgentsCount: 42,
  totalTicketsToday: 1420,

  slaTrend: [
    { month: "Bulan 1 (Baseline)", sla: 78.0, target: 96.0, complaints: 43 },
    { month: "Bulan 2 (Phase 1)", sla: 84.5, target: 96.0, complaints: 31 },
    { month: "Bulan 3 (Copilot)", sla: 89.2, target: 96.0, complaints: 22 },
    { month: "Bulan 4 (Auto QA)", sla: 92.8, target: 96.0, complaints: 16 },
    { month: "Bulan 5 (Now)", sla: 94.2, target: 96.0, complaints: 12 },
    { month: "Target Final", sla: 96.0, target: 96.0, complaints: 10 },
  ],

  sentimentDistribution: [
    { name: "Sangat Puas (Positive)", percentage: 58, color: "#10b981" },
    { name: "Netral (Informative)", percentage: 28, color: "#3b82f6" },
    { name: "Frustrasi (Critical Risk)", percentage: 14, color: "#f43f5e" }
  ],

  agentLeaderboard: [
    { name: "Sarah Wijaya", tickets: 142, csat: 4.9, copilotUsage: "94%", qaScore: 98 },
    { name: "Bambang Perkasa", tickets: 128, csat: 4.8, copilotUsage: "91%", qaScore: 96 },
    { name: "Dewi Lestari", tickets: 119, csat: 4.6, copilotUsage: "88%", qaScore: 92 },
    { name: "Reza Rahadian", tickets: 105, csat: 4.4, copilotUsage: "82%", qaScore: 89 },
  ]
};

export const FINANCIAL_CASE_MODEL = {
  totalInvestment: 6.79, // Rp 6.79M total transformation
  productInvestment: 2.88, // Rp 2.50M dev + 0.38M contingency
  npv3Year: 2.80, // Rp 2.80 miliar NPV
  irr: 33.1, // 33.1% IRR
  roi3Year: 98.7, // 98.7% ROI
  paybackYears: 2.15, // 2.15 Years

  costPerContact: {
    humanAgent: 13.50, // USD
    selfService: 1.84, // USD
    savingsPerContact: 11.66, // USD
    aiTicketCost: "US$ 0.50 - 1.05 vs Human US$ 8 - 12"
  },

  roadmapPhases: [
    {
      phase: "Fase 1 — HERO",
      timeline: "0 - 6 Bulan",
      budget: "Rp 2.50 Miliar",
      features: ["ServeNow Copilot (Agent Assist)", "Automatic Ticket Classification", "Automated Summary", "Smart Routing Engine"],
      goal: "Tekan 43 komplain kritis & tingkatkan SLA 78% ➔ 96%"
    },
    {
      phase: "Fase 2 — EXPANSION",
      timeline: "6 - 12 Bulan",
      budget: "Rp 1.80 Miliar",
      features: ["ServeNow Insights (Lightweight CDP)", "Sentiment Analysis Real-time", "Auto QA (100% Interaction Scoring)", "Self-Service Portal"],
      goal: "Upsell pelanggan existing & Auto QA 100% interaksi"
    },
    {
      phase: "Fase 3 — FRONTIER",
      timeline: "12+ Bulan",
      budget: "Rp 2.49 Miliar",
      features: ["AI Chatbot Otonom Penuh", "Predictive Customer Service", "Customer Journey Analytics", "Vertical Solutions BFSI/Gov Expansion"],
      goal: "Self-service containment 40-60% & Churn rate < 5%"
    }
  ]
};

export const COMPLIANCE_PRESETS = [
  {
    id: "bfsi",
    name: "BFSI / Perbankan & Fintek",
    badge: "Compliance-Grade",
    dataResidency: "Tier-4 Indonesia Local Data Center (On-Prem / Private Cloud)",
    certifications: ["ISO 27001:2022", "OJK Reg 11/2022", "Bank Indonesia Security Guidelines"],
    featuresEnabled: ["Audit Log Real-time", "End-to-End Encryption (AES-256)", "Strict Role-Based Access Control (RBAC)", "Zero Data Outflow outside ID"]
  },
  {
    id: "gov",
    name: "Pemerintahan & Layanan Publik",
    badge: "Government Grade",
    dataResidency: "Pusat Data Nasional (PDN) / Server Lokal Terintegrasi",
    certifications: ["PSE Kominfo", "SNI ISO 27001", "Regulasi UU PDP No. 27/2022"],
    featuresEnabled: ["Konektivitas Layanan Publik", "Integrasi Portal Satu Data", "Multi-factor Hardware Auth"]
  },
  {
    id: "healthcare",
    name: "Kesehatan & Rumah Sakit",
    badge: "HIPAA & PDP Compliant",
    dataResidency: "Cloud Lokal Indonesia Terenkripsi",
    certifications: ["Permenkes Rekam Medis Elektronik", "UU PDP 2022"],
    featuresEnabled: ["Enkripsi Data Pasien (PHI)", "Masking NIK & Rekam Medis otomatis"]
  }
];
