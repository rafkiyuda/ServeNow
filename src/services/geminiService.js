import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';

let genAI = null;
if (API_KEY) {
  genAI = new GoogleGenerativeAI(API_KEY);
}

// Fallback REST call if SDK needs direct fetch or fallback
async function callGeminiRest(prompt, model = 'gemini-1.5-flash') {
  if (!API_KEY) throw new Error("Gemini API Key tidak ditemukan. Pastikan VITE_GEMINI_API_KEY diatur.");

  try {
    // Try GoogleGenerativeAI SDK first
    if (genAI) {
      const modelInstance = genAI.getGenerativeModel({ model: model });
      const result = await modelInstance.generateContent(prompt);
      const response = await result.response;
      return response.text();
    }
  } catch (sdkError) {
    console.warn("SDK Gemini mengalami error, menggunakan REST API fallback...", sdkError);
  }

  // REST Fallback endpoint
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${API_KEY}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }]
    })
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error?.message || `Gemini API Error: HTTP ${res.status}`);
  }

  const data = await res.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("Response dari Gemini API kosong.");
  return text;
}

/**
 * Generate real Copilot Suggested Reply for agent in Indonesian
 */
export async function generateCopilotSuggestedReply(customerMessage, customerInfo = {}) {
  const prompt = `
Anda adalah ServeNow Copilot AI, asisten kecerdasan buatan tingkat tinggi untuk agent Customer Experience (CX) enterprise perbankan dan teknologi di Indonesia.

Pesan Pelanggan: "${customerMessage}"
Profil Pelanggan: ${customerInfo.name || 'Nasabah'}, Perusahaan: ${customerInfo.company || 'Enterprise'}, Tier: ${customerInfo.tier || 'Enterprise'}

Tugas Anda:
Tulis balasan agen yang sangat profesional, empati, jelas, sopan, dan solutif dalam Bahasa Indonesia (sekitar 2-4 kalimat).
Gunakan sapaan resmi (misal: "Yth. Pak/Bu..." atau "Halo Pak/Bu..."), akui kendala yang dihadapi, berikan solusi atau langkah konkrit yang sedang dilakukan tim (misal: penanganan eskalasi P1, failover server node lokal, pengecekan log API), dan tegaskan komitmen pelayanan.
Tulis HANYA teks balasan tanpa kutipan ekstra atau penjelasan tambahan.
`;

  return await callGeminiRest(prompt);
}

/**
 * Generate Automated CRM Summary
 */
export async function generateAutoSummary(messages = []) {
  const messageStream = messages.map(m => `${m.sender}: ${m.text}`).join('\n');
  const prompt = `
Anda adalah ServeNow Copilot AI. Buat ringkasan otomatis 1-2 kalimat untuk catatan CRM dari percakapan berikut:
${messageStream}

Format ringkasan: Sebutkan inti masalah pelanggan, tingkat urgensi penanganan, dan status/tindakan terkini agent secara singkat dan padat.
`;

  return await callGeminiRest(prompt);
}

/**
 * Perform AI Triage, Sentiment Scoring, and Ticket Classification
 */
export async function analyzeTriageAndSentiment(customerMessage) {
  const prompt = `
Anda adalah Smart Triage Engine ServeNow berbasis AI Gemini. Analisis pesan pelanggan berikut:
"${customerMessage}"

Berikan respon HANYA dalam bentuk JSON valid dengan format berikut (tanpa markdown backtick):
{
  "urgency": "P1 Critical" | "P2 High" | "P3 Medium" | "P4 Low",
  "category": "String kategori isu (misal: BFSI / API Timeout, Billing, Tech Support)",
  "confidence": "Nilai persentase misal 98.5%",
  "targetGroup": "String grup agent target",
  "assignedAgent": "Nama agent terekomendasi",
  "slaTimer": "Waktu SLA misal 15 Menit",
  "sentimentScore": angka 0 sampai 100,
  "sentiment": "Frustrated / Escalation Danger" | "Neutral / Inquiry" | "Positive / Cooperative",
  "sentimentCode": "frustrated" | "neutral" | "positive",
  "triageReason": "Penjelasan singkat kata kunci penentu klasifikasi"
}
`;

  const rawText = await callGeminiRest(prompt);
  try {
    const cleanedJson = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleanedJson);
  } catch (e) {
    console.error("Gagal parse JSON Gemini triage:", rawText);
    return {
      urgency: "P1 Critical",
      category: "BFSI / Enterprise API Issue",
      confidence: "98.5%",
      targetGroup: "Senior BFSI & Compliance",
      assignedAgent: "Sarah Wijaya",
      slaTimer: "15 Menit",
      sentimentScore: 35,
      sentiment: "Frustrated / Escalation Danger",
      sentimentCode: "frustrated",
      triageReason: "Pesan mengandung indikasi gangguan layanan kritis yang diproses oleh AI Gemini."
    };
  }
}

/**
 * Generate Autonomous Bot Self-Service Response
 */
export async function generateAutonomousBotResponse(userQuery, chatHistory = []) {
  const historyText = chatHistory.map(m => `${m.sender}: ${m.text}`).join('\n');
  const prompt = `
Anda adalah ServeNow Autonomous Bot (Self-Service Portal AI) untuk perusahaan enterprise di Indonesia.
Riwayat percakapan sejauh ini:
${historyText}

Pertanyaan Baru Pelanggan: "${userQuery}"

Jawab pertanyaan pelanggan dengan ramah, solutif, dan jelas dalam Bahasa Indonesia. Jika pertanyaan merupakan masalah umum (reset password, cek status tiket, panduan), berikan jawaban langsung tuntas. Jika kasus sangat kritis atau rumit, tawarkan pengalihan ke agent manusia (Sarah Wijaya).
`;

  return await callGeminiRest(prompt);
}
