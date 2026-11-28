# 04 — DESIGN DIRECTION COMPARISON & RECOMMENDATION
**Proyek:** Redesign Website El-Kaafie Center (`elkaafieedu.com`)  

---

## 1. Evaluation Matrix (Skala 1–5)
*Catatan: Penilaian dilakukan objektif berdasarkan kebutuhan pengguna Phase 02B, kendala aset asli, dan realitas teknis.*

| Kriteria Evaluasi | Direction A: Modern Institutional | Direction B: Editorial & Cultural | Direction C: Contemporary Educational |
| :--- | :---: | :---: | :---: |
| **1. Trustworthiness (Kredibilitas)** | **5** | 4 | 4 |
| **2. Brand Distinctiveness (Kekhasan)** | 3 | **5** | 4 |
| **3. User Friendliness (Kemudahan Awam)** | 4 | 3 | **5** |
| **4. Parent Appeal (Daya Tarik Orang Tua)** | **5** | 4 | 4 |
| **5. Prospective Student Appeal (Daya Tarik Santri)** | 3 | 4 | **5** |
| **6. Content Readability (Keterbacaan)** | **5** | 4 | 4 |
| **7. Program Discovery (Eksplorasi Program)** | 4 | 3 | **5** |
| **8. Conversion Support (Dukungan Konversi)** | 4 | 3 | **5** |
| **9. Mobile Adaptability (Adaptasi Mobile)** | **5** | 3 | **5** |
| **10. Accessibility Potential** | **5** | 3 | **5** |
| **11. Technical Feasibility (Next.js Stack)** | **5** | 4 | **5** |
| **12. Long-Term Maintainability** | **5** | 3 | **5** |
| **Total Skor (Maks. 60)** | **53** | **43** | **56** |

---

## 2. Trade-Off Analysis
- **Direction A (Modern Institutional)** unggul mutlak di aspek kepercayaan orang tua, keterbacaan, dan pemeliharaan jangka panjang, tetapi berisiko terasa kurang memikat bagi calon santri muda jika terlalu kaku.
- **Direction B (Editorial & Cultural)** paling unik secara estetika dan penceritaan (seperti komponen *Elias Author Hero*), namun kompleks di layar mobile dan kurang efisien jika diterapkan ke seluruh halaman karena calon pendaftar butuh melihat harga dan syarat dengan cepat.
- **Direction C (Contemporary Educational)** unggul di *user friendliness*, *program discovery*, *mobile adaptability*, dan konversi, namun perlu dijaga agar tidak terasa seperti produk SaaS/startup umum.

---

## 3. Strategic Recommendation: Coherent Hybrid ("Guided Academic Heritage")
Kami merekomendasikan **Direction C (Contemporary Educational Experience) sebagai kerangka utama**, diperkuat oleh **Direction A (Modern Institutional) untuk kepercayaan & struktur data**, serta **aksen Direction B (Editorial & Cultural) secara terbatas pada tipografi aksen & Leadership Spotlight (`#pembina`)**.

### Mengapa Kombinasi Ini Paling Tepat?
1. **Untuk El-Kaafie Center:** Mempertahankan identitas warna *Emerald Teal + Amber Gold* dari logo resmi dan menempatkan profil *Dr. Rizzaldy* secara berwibawa tanpa mengorbankan kecepatan loading atau kemudahan update data.
2. **Untuk Calon Santri (Primary 1):** Pengalaman eksplorasi 4 program (Tab + Perbandingan), 7 Tahapan Seleksi interaktif, dan Modal Pendaftaran terasa cepat, modern, dan tidak mengintimidasi.
3. **Untuk Orang Tua / Wali (Primary 2):** Strukturnya tetap teratur dan transparan layaknya institusi mapan (Direction A)—biaya, alamat fisik Baleendah, kontak WA, dan bukti foto nyata tampil jelas tanpa tertimbun efek visual berlebihan.
4. **Realistis Secara Teknis:** Seluruh fondasi prototipe Next.js saat ini sudah selaras dengan arah hybrid ini, sehingga Phase 03B–03C dapat langsung menyempurnakan hierarki, perbandingan program, dan subhalaman tanpa merombak ulang dari nol.
