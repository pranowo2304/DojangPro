import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Gemini AI endpoint for SWOT Analysis and Training Recommendations
  app.post('/api/ai-swot', async (req, res) => {
    try {
      const { studentName, belt, age, attendanceRate, notes, kyorugiSkill, poomsaeSkill } = req.body;
      
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: 'GEMINI_API_KEY is not configured in environment variables.' });
      }

      const ai = new GoogleGenAI({ apiKey });

      const prompt = `
Analisis atlet Taekwondo berikut dan berikan evaluasi SWOT dalam Bahasa Indonesia yang profesional dan membangkitkan semangat (encouraging):
Nama Siswa: ${studentName}
Sabuk (Geup/Dan): ${belt}
Usia: ${age} tahun
Tingkat Kehadiran: ${attendanceRate}%
Keahlian Kyorugi (Tarung): ${kyorugiSkill || 'Menengah'} (skor 1-10)
Keahlian Poomsae (Rangkaian Jurus): ${poomsaeSkill || 'Menengah'} (skor 1-10)
Catatan Pelatih Sebelumnya: ${notes || 'Rajin dan berpotensi'}

Berikan output dalam format JSON valid dengan struktur berikut tanpa markdown tambahan di luar JSON (atau gunakan format JSON murni):
{
  "strengths": ["kekuatan 1", "kekuatan 2", "kekuatan 3"],
  "weaknesses": ["kelemahan 1", "kelemahan 2"],
  "opportunities": ["peluang 1", "peluang 2"],
  "threats": ["ancaman/tantangan 1", "ancaman/tantangan 2"],
  "recommendedDrills": ["latihan mandiri 1", "latihan mandiri 2", "latihan mandiri 3"],
  "coachMessage": "Pesan motivasi singkat dari Sabeumnim untuk atlet ini."
}
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents: prompt,
      });

      const textResponse = response.text || '';
      // Clean up markdown block if present
      const cleanedJson = textResponse.replace(/```json/g, '').replace(/```/g, '').trim();
      
      let parsed;
      try {
        parsed = JSON.parse(cleanedJson);
      } catch (err) {
        parsed = {
          strengths: ["Disiplin latihan tinggi", "Semangat juang baik", "Fisik dasar prima"],
          weaknesses: ["Kelenturan tubuh perlu ditingkatkan", "Stamina ronde ke-3"],
          opportunities: ["Potensi ikut kejuaraan tingkat kota/provinsi", "Peluang naik tingkat sabuk berikutnya"],
          threats: ["Konsistensi latihan saat musim ujian sekolah", "Cedera ringan kaki"],
          recommendedDrills: ["Fokus stretching 15 menit setiap hari", "Latihan interval pad speed kending", "Latihan footwork gesit"],
          coachMessage: `Tetap semangat berlatih, ${studentName}! Fokus pada perbaikan teknik dasar dan tingkatkan stamina.`
        };
      }

      res.json(parsed);
    } catch (error: any) {
      console.error('Error generating AI SWOT:', error);
      res.status(500).json({ error: error.message || 'Failed to generate AI SWOT analysis' });
    }
  });

  // Gemini AI endpoint for Competitor SWOT Analysis
  app.post('/api/competitor-swot', async (req, res) => {
    try {
      const { competitorName, category, youtubeUrl, notes } = req.body;
      
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: 'GEMINI_API_KEY is not configured.' });
      }

      const ai = new GoogleGenAI({ apiKey });

      const prompt = `
Analisis kompetitor/rival Taekwondo berikut untuk keperluan Sport Intelligence & taktik tanding:
Nama Kompetitor: ${competitorName}
Kategori / Kelas: ${category}
Catatan Taktik / Video URL: ${youtubeUrl || 'Tidak ada URL'}
Catatan Pengamatan Pelatih: ${notes || 'Gaya menyerang agresif'}

Berikan output dalam format JSON valid dengan struktur berikut tanpa markdown tambahan:
{
  "strengths": ["kekuatan tanding 1", "kekuatan tanding 2"],
  "weaknesses": ["kelemahan / celah pertahanan 1", "kelemahan 2"],
  "opportunities": ["peluang serangan balik 1", "peluang 2"],
  "threats": ["ancaman teknik andalan 1", "ancaman 2"],
  "combatStrategy": "Strategi tanding (game plan) yang direkomendasikan untuk mengalahkan kompetitor ini."
}
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents: prompt,
      });

      const textResponse = response.text || '';
      const cleanedJson = textResponse.replace(/```json/g, '').replace(/```/g, '').trim();
      
      let parsed;
      try {
        parsed = JSON.parse(cleanedJson);
      } catch (err) {
        parsed = {
          strengths: ["Kecepatan tendangan depan (ap-chagi)", "Stamina ronde pertama tinggi"],
          weaknesses: ["Celah terbuka saat mundur (counter-attack target)", "Kurang sabar di clinch"],
          opportunities: ["Serangan balik mendadak (banned/counter kick)", "Tekan di ronde ke-3"],
          threats: ["Tendangan putar kepala (dollyo/dwi-chagi mendadak)"],
          combatStrategy: "Jaga jarak di ronde 1-2, serang balik saat lawan melakukan tendangan beruntun yang melelahkan."
        };
      }

      res.json(parsed);
    } catch (error: any) {
      console.error('Error generating competitor SWOT:', error);
      res.status(500).json({ error: error.message || 'Failed to generate competitor SWOT' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (_, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(3000, '0.0.0.0', () => {
    console.log('Dojang Taekwondo Pro Server running on http://localhost:3000');
  });
}

startServer();
