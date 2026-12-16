import type { Metadata } from 'next'
import { SiteHeader, SiteFooter } from '../components/SiteChrome'

export const metadata: Metadata = {
  title: 'Kebijakan Privasi - Floodbar',
  description: 'Kebijakan privasi Floodbar.id: data yang kami kumpulkan, cara penggunaannya, cookie dan iklan, serta hak Anda atas data pribadi.',
}

export default function KebijakanPrivasiPage() {
  return (
    <>
      <SiteHeader />
      <main style={{ maxWidth: 820, margin: '0 auto', padding: '48px 20px 72px', lineHeight: 1.75, color: '#1f2937' }}>
        <h1 style={{ fontSize: 32, marginBottom: 8 }}>Kebijakan Privasi</h1>
        <p style={{ color: '#6b7280', marginBottom: 32 }}>Terakhir diperbarui: 16 Desember 2026</p>

        <p>
          Floodbar.id (&ldquo;kami&rdquo;) menghormati privasi Anda. Halaman ini menjelaskan data pribadi apa saja yang
          kami kumpulkan saat Anda mengunjungi website ini, memesan produk sekat pintu anti banjir, atau menghubungi
          admin kami, bagaimana data itu digunakan, dan hak Anda atas data tersebut.
        </p>

        <h2>Data yang kami kumpulkan</h2>
        <ul>
          <li><b>Data pesanan:</b> nama, nomor WhatsApp/telepon, alamat email, alamat pengiriman, ukuran pintu, dan rincian pesanan yang Anda isi pada formulir pemesanan.</li>
          <li><b>Data pembayaran:</b> metode pembayaran dan status transaksi. Pembayaran online diproses oleh penyedia pembayaran pihak ketiga (Xendit); kami tidak menyimpan nomor kartu atau kredensial pembayaran Anda.</li>
          <li><b>Data komunikasi:</b> isi percakapan saat Anda menghubungi admin melalui WhatsApp atau email.</li>
          <li><b>Data teknis:</b> alamat IP, jenis perangkat dan browser, halaman yang dikunjungi, dan sumber kunjungan, yang tercatat otomatis oleh server dan alat analitik.</li>
        </ul>

        <h2>Cara kami menggunakan data</h2>
        <ul>
          <li>Memproses, memproduksi, dan mengirim pesanan Anda, termasuk menghitung ongkos kirim dan memberi kabar status pesanan.</li>
          <li>Menghubungi Anda terkait pesanan, pembayaran, garansi, dan layanan purna jual.</li>
          <li>Meningkatkan website, produk, dan layanan kami.</li>
          <li>Mengukur efektivitas iklan dan menampilkan iklan yang relevan (lihat bagian Cookie dan iklan).</li>
        </ul>
        <p>Kami tidak menjual data pribadi Anda kepada pihak lain.</p>

        <h2>Cookie dan iklan</h2>
        <p>
          Website ini menggunakan cookie dan teknologi serupa, termasuk Google Tag Manager, Google Analytics, dan Meta
          Pixel, untuk memahami bagaimana pengunjung menggunakan website dan mengukur hasil iklan kami di Google dan
          Meta (Facebook/Instagram). Alat-alat ini dapat mencatat halaman yang Anda kunjungi dan tindakan seperti
          mengklik tombol WhatsApp atau menyelesaikan pemesanan.
        </p>
        <p>
          Anda dapat menolak atau menghapus cookie melalui pengaturan browser Anda. Anda juga dapat mengatur preferensi
          iklan melalui pengaturan akun Google dan Meta Anda. Menonaktifkan cookie tidak menghalangi Anda memesan produk.
        </p>

        <h2>Pihak ketiga</h2>
        <p>
          Data Anda hanya dibagikan sebatas yang diperlukan kepada: penyedia pembayaran (Xendit), perusahaan ekspedisi
          untuk pengiriman, penyedia layanan hosting dan analitik/iklan (Google dan Meta), serta bila diwajibkan oleh
          hukum. Masing-masing pihak memproses data sesuai kebijakan privasinya sendiri.
        </p>

        <h2>Penyimpanan dan keamanan</h2>
        <p>
          Data pesanan disimpan selama diperlukan untuk memenuhi pesanan, garansi, dan kewajiban pencatatan kami.
          Kami menerapkan langkah pengamanan yang wajar untuk melindungi data dari akses yang tidak sah.
        </p>

        <h2>Hak Anda</h2>
        <p>
          Anda berhak meminta akses, perbaikan, atau penghapusan data pribadi Anda yang kami simpan, serta menarik
          persetujuan penggunaan data untuk pemasaran. Hubungi kami melalui kontak di bawah dan kami akan menindaklanjuti
          permintaan Anda.
        </p>

        <h2>Perubahan kebijakan</h2>
        <p>
          Kebijakan ini dapat diperbarui dari waktu ke waktu. Versi terbaru selalu tersedia di halaman ini beserta
          tanggal pembaruannya.
        </p>

        <h2>Kontak</h2>
        <p>
          Floodbar.id<br />
          Workshop: Jl. Soekarno Hatta, Ngembal Kulon, Kec. Jati, Kabupaten Kudus, Jawa Tengah 59341<br />
          Email: <a href="mailto:sekatbanjirfloodbar@gmail.com">sekatbanjirfloodbar@gmail.com</a><br />
          WhatsApp: <a href="https://wa.me/6289504656116" target="_blank" rel="noopener">0895-0465-6116</a>
        </p>
      </main>
      <SiteFooter />
    </>
  )
}
