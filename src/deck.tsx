import type { ComponentType } from 'react'
import raw from './generated/slides.json'
import UsersScale from './slides/UsersScale'
import Pipeline from './slides/Pipeline'
import LcbInteractive from './slides/LcbInteractive'
import { EvaluationMetrics, EvaluationBaselines } from './slides/Evaluation'
import VideoSlide from './slides/VideoSlide'
import FiturExtraction from './slides/FiturExtraction'
import FiturContoh from './slides/FiturContoh'
import { FiturTextual, FiturTools, FiturSchemaSemantic } from './slides/FiturDetail'
import CareFlow from './slides/CareFlow'
import ResearchGap from './slides/ResearchGap'
import IndustryRouting from './slides/IndustryRouting'
import DatasetPhases from './slides/DatasetPhases'
import Contributions from './slides/Contributions'
import ReceiptFlow from './slides/ReceiptFlow'
import RetryChain from './slides/RetryChain'
import AgenticIntro from './slides/AgenticIntro'

export type Entry = {
  id: string
  title: string
  kick: string
  notes: string
  html?: string
  comp?: ComponentType
  interactive?: boolean
}

type Raw = { id: string; old: number; title: string; kick: string; dark: boolean; alt: string; notes: string; html: string }
const S = raw as Raw[]
const html = (old: number, title?: string): Entry => {
  const r = S.find((x) => x.old === old)!
  return { id: r.id, title: title ?? r.title, kick: r.kick, notes: r.notes, html: r.html }
}
const comp = (old: number, c: ComponentType): Entry => {
  const r = S.find((x) => x.old === old)!
  return { id: r.id, title: r.title, kick: r.kick, notes: r.notes, comp: c, interactive: true }
}

export const DECK: Entry[] = [
  html(1, 'Judul'),
  {
    id: 'agentik',
    title: 'Apa itu agentik?',
    kick: '1 · MASALAH',
    interactive: true,
    comp: AgenticIntro,
    notes:
      'Sebelum bicara biaya, kita samakan dulu istilahnya. LLM biasa hanya menjawab: ada pertanyaan, ada jawaban, satu panggilan. Sistem agentik bertindak untuk mencapai tujuan. Misalnya saya minta pesankan tiket pesawat ke Bali. Ia memutuskan sendiri langkahnya: mencari penerbangan, membandingkan harga dan jam, mengisi data penumpang, lalu memesan dan membayar. Tiap langkah ia memakai alat atau fungsi, melihat hasilnya, lalu memutuskan langkah berikutnya. Langkah dan nama fungsi di sini hanya ilustrasi. Yang penting, biasanya tiap langkah adalah satu panggilan model, jadi satu tugas agentik berarti banyak panggilan, dan tiap panggilan ada tagihannya. Memanggil fungsi yang tepat dengan parameter yang tepat itulah yang diukur benchmark BFCL yang saya pakai.',
  },
  html(2),
  {
    id: 'skala',
    title: 'Satu orang tak terasa, seribu orang terasa',
    kick: '1 · MASALAH',
    interactive: true,
    comp: UsersScale,
    notes:
      'Mulai dari satu pengguna: Astra sekitar Rp18.000 per hari dan Luna Rp180. Ketika pengguna menjadi seribu, selisihnya sekitar Rp534,6 juta per bulan. Kurs ilustratif Rp16.000 per USD, bukan kurs aktual. Asumsinya seratus tugas per orang per hari; silakan geser jumlah pengguna dan tugas untuk melihat bagaimana angkanya berubah. Ini kasus terburuk dan hanya ilustrasi, bukan hasil penelitian. Karena itu memilih model per tugas menjadi penting ketika skalanya besar.',
  },
  comp(3, ReceiptFlow),
  {
    ...comp(4, RetryChain),
    title: 'Selalu yang murah: dipanggil berkali-kali',
    notes:
      'Lalu kenapa tidak selalu coba model murah dulu, dan naik kalau gagal? Kalau model murah berhasil di percobaan pertama, itu memang sangat murah. Tetapi pada tugas yang ia gagal terus, biayanya justru sedikit di atas langsung ke model mahal, 103 berbanding 100 satuan, dan pengguna menunggu empat putaran. Lebih parah lagi, kalau salahnya tampak valid, tidak ada yang mencoba ulang. Contoh dari uji coba: model murah mengisi type dengan violent crime, padahal yang benar violent. Karena itu model yang tepat harus dipilih di awal.',
  },
  html(5),
  {
    id: 'research-gap',
    title: 'Di mana posisi CARE?',
    kick: '1 · MASALAH · TINJAUAN PUSTAKA',
    comp: ResearchGap,
    notes: "Narasi 40 detik: penelitian sebelumnya dikelompokkan menjadi tiga pendekatan: hasil eksekusi (FrugalGPT dan AutoMix), prediksi (RouteLLM dan Switchcraft), serta ketidakpastian (CP-Router dan UCCI). Kelompok dapat beririsan dan bukan taksonomi eksklusif. Switchcraft adalah penelitian terdekat karena memprediksi keberhasilan pemanggilan fungsi. Switchcraft v2 (30 Oktober 2026) juga menggunakan Platt Scaling dan threshold tuning. CARE menguji apakah menambahkan batas bawah bootstrap (LCB) sebagai gerbang pemilihan awal memberi manfaat biaya pada keandalan yang sebanding setelah pemulihan. CPST adalah total biaya seluruh tugas dibagi jumlah tugas berhasil. UCCI menggunakan ketidakpastian token keluaran dan isotonic regression; CP-Router memakai conformal prediction; AutoMix memakai self-verification dan POMDP. CARE tidak menawarkan jaminan statistik formal. Jangan mengklaim kalibrasi atau routing pra-eksekusi sebagai kebaruan. Angka ilustrasi untuk pertanyaan penguji: probabilitas terkalibrasi 90%, LCB 75%, ambang 80%; model lolos aturan estimasi titik tetapi tidak lolos gerbang LCB. Ini bukan hasil eksperimen.",
  },
  {
    id: 'industry-routing',
    title: 'Peluang dan tantangan model routing',
    kick: '1 · MASALAH · PERSPEKTIF INDUSTRI',
    comp: IndustryRouting,
    interactive: true,
    notes: 'Mulai dari Cursor: pemilihan model otomatis untuk coding menunjukkan relevansi komersial produk AI coding. Nilai akuisisi 60 miliar dolar adalah nilai perusahaan, bukan nilai routing tersendiri. Mekanisme internal routing tidak sepenuhnya terbuka. Beralih ke 9Router sebagai contoh implementasi terbuka: Fusion menjalankan n model paralel dan satu judge pada jalur normal; judge dapat dilewati jika hanya satu model berhasil. Jumlah panggilan bukan rasio biaya token. CARE meneliti pemilihan satu model awal berdasarkan biaya dan keandalan; pemulihan tetap dimungkinkan. Kedua produk bukan baseline eksperimen.',
  },
  comp(6, CareFlow),
  html(7),
  comp(8, LcbInteractive),
  html(9),
  html(10),
  html(11),
  {
    id: 'alur-data',
    title: 'Dari BFCL mentah ke dataset beku',
    kick: '3 · PENELITIAN · RINCIAN TEKNIS',
    interactive: true,
    comp: Pipeline,
    notes:
      'Beginilah perjalanan data dari BFCL mentah sampai menjadi dataset beku. Mulai dari 4.696 tugas di 19 kategori berskor. Saya hanya memakai pemanggilan fungsi satu giliran, jadi multi-turn, web search, dan memory dibuang, tersisa 3.641 tugas. Soal kembar atau hampir kembar dikelompokkan: ada 333 kelompok yang memuat 1.874 tugas, dan satu kelompok tidak pernah terbelah supaya tidak bocor antara data latih dan uji. Lalu tiap soal diubah menjadi 39 kolom fitur pra-eksekusi. Pada fase eksekusi, kedua model direncanakan mengerjakan semua soal sehingga terbentuk 7.282 observasi tugas-model. Pembagian 60, 20, 20 dilakukan menurut kelompok, dan final test disegel. Klik tiap tahap untuk melihat rinciannya.',
  },
  html(12),
  {
    id: 'fitur-ekstraksi',
    title: 'Satu soal menjadi satu baris angka',
    kick: '3 · PENELITIAN · RINCIAN TEKNIS',
    interactive: false,
    comp: FiturExtraction,
    notes:
      'Untuk setiap soal, saya mengubahnya menjadi satu baris angka. Ada dua jalur. Jalur struktural menghitung ciri yang terlihat langsung dengan aturan pasti: seberapa panjang permintaannya, berapa alat, berapa parameter, seberapa dalam skemanya. Jalur semantik memakai model embedding E5 untuk membaca makna, terutama seberapa cocok permintaan dengan alat yang tersedia. Keduanya digabung per ID tugas. Semuanya dihitung sebelum soal dijalankan, tanpa label kategori. Kalau ditanya jumlahnya: 39 kolom, tapi banyak yang mengukur hal yang sama dengan cara berbeda, misalnya panjang dalam karakter, kata, dan token. Rincian: 35 kolom struktural didefinisikan; schema_composition_count konstan dan dikeluarkan sehingga tersisa 34 (33 numerik dan satu kategori bahasa). Semantik terdiri dari dua vektor 384 dimensi dan tiga angka kemiripan. Ini 39 kolom, bukan 39 dimensi numerik; setelah membentangkan vektor terdapat 805 komponen termasuk satu kategori bahasa, sebelum encoding kategori. ID tugas, kategori, nama berkas, dan ID kelompok bukan fitur.',
  },
  {
    id: 'fitur-teks',
    title: 'Fitur teks: instruksi dan deskripsi alat',
    kick: '3 · PENELITIAN · RINCIAN TEKNIS',
    comp: FiturTextual,
    interactive: true,
    notes: 'Tiga belas kolom: sepuluh ciri instruksi dan tiga ukuran deskripsi alat. Bahasa dideteksi secara heuristik dan bersifat kategorikal. Token yang dihitung adalah token encoder E5, bukan tagihan token model kandidat. Nomor mengikuti urutan manifest dataset X yang tervalidasi.',
  },
  {
    id: 'fitur-alat',
    title: 'Fitur alat: jumlah dan tipe parameter',
    kick: '3 · PENELITIAN · RINCIAN TEKNIS',
    comp: FiturTools,
    interactive: true,
    notes: 'Dua belas kolom menggambarkan alat yang tersedia dan tipe parameter tingkat atas. Tidak ada informasi fungsi atau argumen jawaban referensi. Jumlah opsional, rata-rata parameter, dan rasio wajib merupakan alias turunan yang tidak disertakan untuk menghindari redundansi deterministik.',
  },
  {
    id: 'fitur-skema-semantik',
    title: 'Fitur skema dan semantik',
    kick: '3 · PENELITIAN · RINCIAN TEKNIS',
    comp: FiturSchemaSemantic,
    interactive: true,
    notes: 'Sembilan kolom skema dan lima kolom semantik. Model intfloat/multilingual-e5-small dipin pada revisi 0a1c1d9ee03224db176563ffcfbc3bbc38f35266; input panjang dipotong menjadi chunk tanpa membuang token. Dua vektor masing-masing berdimensi 384 dan tiga statistik cosine similarity. Pada empat tugas tanpa alat, tiga similarity bernilai NA. Fitur schema_composition_count dikeluarkan karena konstan. Ini adalah fitur pra-eksekusi, bukan bukti keberhasilan prediksi.',
  },
  {
    id: 'fitur-contoh',
    title: 'Transformasi satu tugas menjadi 39 fitur',
    kick: '3 · PENELITIAN · RINCIAN TEKNIS',
    interactive: true,
    comp: FiturContoh,
    notes: 'Satu tugas asli simple_python_0 dari BFCL V4 commit 6ea5797. Tab input memperlihatkan instruksi dan schema asli. Tab struktural memuat 34 nilai dari CSV Phase 1, dan tab semantik memuat dua vektor 384 dimensi serta tiga statistik dari feature_matrix.parquet. Karena hanya satu alat, mean dan max sama serta std nol. Nilai tampilan dibulatkan, nilai sumber disimpan. Label keberhasilan belum tersedia. Tidak ada ground truth pada input.',
  },
  { ...comp(14, DatasetPhases), title: 'Pembagian data dan tahapan eksperimen', interactive: false, notes: 'Training 2.185 tugas: melatih estimator, validasi silang kelompok dan pemilihan hyperparameter. Calibration 729 tugas: melatih kalibrator dari prediksi estimator dan label aktual, menghitung LCB dan memilih konfigurasi lambda, alpha, K. Bootstrap mengambil sampel ulang training dan calibration secara terpisah, melatih ulang estimator dan kalibrator. Final test 727 tugas: menggunakan seluruh komponen beku untuk prediksi, kalibrasi, LCB, routing dan evaluasi biaya serta keandalan. Label final test disegel sampai artefak dibekukan. Tidak ada pelatihan ulang atau penyetelan pada final test.' },
  html(15),
  { ...comp(16, EvaluationMetrics), title: 'Metrik keberhasilan CARE', interactive: false, notes: 'CPST adalah seluruh biaya termasuk gagal dan pemulihan dibagi jumlah tugas berhasil. R adalah proporsi keberhasilan akhir. Log loss dan Brier mengukur kualitas probabilitas, lebih kecil lebih baik. Total biaya setara tarif API dan latency mean, median, p90, p95 adalah pendukung. H1a log loss dan Brier; H1b, H2a, H2b CPST dengan kendala keandalan; H2c kurva keandalan-biaya.' },
  { ...comp(17, EvaluationBaselines), title: 'Strategi pembanding dan kriteria keberhasilan', interactive: false, notes: 'Bandingkan pada tugas dan aturan pemulihan yang sama. Always-Efficient dan Always-Frontier selalu memilih satu model; Best Static Feasible dipilih pada calibration; Random Mix adalah pembanding campuran; Category Lookup menggunakan kategori; router estimasi titik adalah ablation tanpa LCB, bukan reproduksi RouteLLM. Oracle retrospektif hanya acuan. Contoh A dan B masing-masing 100 tugas, biaya 100 dan 110 satuan, berhasil 80 dan 90; CPST 1,25 dan 1,22. Klaim hemat mensyaratkan R CARE memenuhi tau_rel = R_ref - delta yang ditetapkan pada calibration, serta perbandingan CPST sesuai hipotesis. Target absolut 0,90 dilaporkan sebagai acuan. Hasil negatif tetap dilaporkan.' },
  html(18),
  html(19),
  html(20),
  { ...comp(21, Contributions), title: 'Kontribusi utama penelitian', interactive: false, notes: 'Penelitian ini memiliki tiga kontribusi yang ditargetkan. Pertama, mengembangkan CARE untuk memilih model sebelum tugas dijalankan berdasarkan peluang keberhasilan terkalibrasi dan batas bawah bootstrap (LCB). Kedua, menyusun evaluasi yang adil dengan pemisahan data berdasarkan kelompok, label evaluator resmi, dan aturan pemulihan yang sama. Ketiga, menguji apakah CARE menghemat biaya per tugas berhasil (CPST) sambil memenuhi target keandalan empiris setelah pemulihan. Hasil positif maupun negatif akan dilaporkan. Kontribusi adalah integrasi dan pengujian metode, bukan penemuan algoritma kalibrasi atau bootstrap baru.' },
  comp(22, VideoSlide),
  html(23, 'Penutup'),
]

