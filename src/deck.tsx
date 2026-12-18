import type { ComponentType } from 'react'
import raw from './generated/slides.json'
import UsersScale from './slides/UsersScale'
import Pipeline from './slides/Pipeline'
import LcbInteractive from './slides/LcbInteractive'
import CpstInteractive from './slides/CpstInteractive'
import VideoSlide from './slides/VideoSlide'
import FiturExtraction from './slides/FiturExtraction'
import FiturContoh from './slides/FiturContoh'
import CareFlow from './slides/CareFlow'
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
      'Satu orang yang memakai model frontier untuk semua tugasnya hanya menghabiskan sekitar satu dolar sehari, hampir tidak terasa. Tetapi ketika pemakainya seribu orang, angkanya menjadi sekitar seribu seratus dolar per hari, dan selisihnya dengan model ringan sekitar tiga puluh tiga ribu dolar per bulan. Asumsinya seratus tugas per orang per hari; silakan geser jumlah pengguna dan tugas untuk melihat bagaimana angkanya berubah. Ini kasus terburuk dan hanya ilustrasi, bukan hasil penelitian. Karena itu memilih model per tugas menjadi penting ketika skalanya besar.',
  },
  comp(3, ReceiptFlow),
  {
    ...comp(4, RetryChain),
    title: 'Selalu yang murah: dipanggil berkali-kali',
    notes:
      'Lalu kenapa tidak selalu coba model murah dulu, dan naik kalau gagal? Karena satu tugas jadi dipanggil berkali-kali. Model murah gagal, dicoba lagi, gagal lagi, baru akhirnya naik ke model mahal. Biaya terkumpul dari setiap percobaan, dan pengguna menunggu setiap putarannya. Angka koin di sini hanya ilustrasi. Yang lebih buruk, kalau salahnya tampak valid, tidak ada yang mencoba ulang. Ini contoh nyata dari uji coba: model murah mengisi type dengan violent crime, padahal yang benar violent. Formatnya valid, tidak ada error, jadi tidak pernah naik ke Astra. Karena itu model yang tepat harus dipilih di awal.',
  },
  html(5),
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
      'Beginilah perjalanan data dari BFCL mentah sampai menjadi dataset beku. Mulai dari 4.696 tugas di 19 kategori berskor. Saya hanya memakai pemanggilan fungsi satu giliran, jadi multi-turn, web search, dan memory dibuang, tersisa 3.641 tugas. Soal kembar atau hampir kembar dikelompokkan: ada 333 kelompok yang memuat 1.874 tugas, dan satu kelompok tidak pernah terbelah supaya tidak bocor antara data latih dan uji. Lalu kedua model mengerjakan semua soal sehingga ada 7.282 baris, dan untuk tiap soal dihitung 39 kolom fitur. Terakhir data dibagi 60, 20, 20 menurut kelompok, dan final test disegel. Klik tiap tahap untuk melihat rinciannya.',
  },
  html(12),
  {
    id: 'fitur-ekstraksi',
    title: 'Satu soal menjadi satu baris angka',
    kick: '3 · PENELITIAN · RINCIAN TEKNIS',
    interactive: false,
    comp: FiturExtraction,
    notes:
      'Untuk setiap soal, saya mengubahnya menjadi satu baris angka. Ada dua jalur. Jalur struktural menghitung ciri yang terlihat langsung dengan aturan pasti: seberapa panjang permintaannya, berapa alat, berapa parameter, seberapa dalam skemanya. Jalur semantik memakai model embedding E5 untuk membaca makna, terutama seberapa cocok permintaan dengan alat yang tersedia. Keduanya digabung per ID tugas. Semuanya dihitung sebelum soal dijalankan, tanpa label kategori. Kalau ditanya jumlahnya: 39 kolom, tapi banyak yang mengukur hal yang sama dengan cara berbeda, misalnya panjang dalam karakter, kata, dan token. Rincian: 35 kolom struktural didefinisikan, satu yang konstan dibuang jadi 34; semantik terdiri dari dua vektor 384 dimensi dan tiga angka kemiripan, sehingga totalnya sekitar 805 angka per tugas. ID tugas, kategori, nama berkas, dan ID kelompok bukan fitur.',
  },
  {
    id: 'fitur-contoh',
    title: 'Contoh baris dataset',
    kick: '3 · PENELITIAN · RINCIAN TEKNIS',
    interactive: false,
    comp: FiturContoh,
    notes:
      'Beginilah bentuk satu baris dataset. Lima soal asli, dan hanya beberapa kolom wakil yang ditampilkan. Perhatikan baris keempat: soal itu tidak punya alat, jadi kemiripan instruksi dan alat sengaja kosong, bukan nol, karena nol berarti tidak mirip sedangkan kosong berarti tidak ada yang dibandingkan. Kolom hasil Luna dan Astra baru terisi setelah soal dijalankan di fase eksekusi.',
  },
  html(14),
  html(15),
  { ...comp(16, CpstInteractive), interactive: false },
  html(17),
  html(18),
  html(19),
  html(20),
  html(21),
  comp(22, VideoSlide),
  html(23, 'Penutup'),
]

