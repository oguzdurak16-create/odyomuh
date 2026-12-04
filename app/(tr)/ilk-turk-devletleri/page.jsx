import Link from 'next/link';
import { dates, studyPath, terms } from '../../../lib/turk-history-study';
import StudyQuiz from './StudyQuiz';
import styles from './study.module.css';

const title = 'İlk Türk Devletleri: Kavramlar, Kronoloji ve Mini Test';
const description = 'Kut, töre, toy, orun, ülüş ve ongunu örneklerle ayır. Göktürk ve Uygur kronolojisini öğren, 6 soruluk açıklamalı tarih testini çöz.';

export const metadata = {
  title,
  description,
  alternates: { canonical: studyPath },
  openGraph: { title, description, url: studyPath, type: 'website', locale: 'tr_TR' },
};

export default function StudyPage() {
  return <main className={styles.page}>
    <nav className={styles.crumb} aria-label="Sayfa yolu"><Link href="/">Ana sayfa</Link> / <Link href="/p/ders-notlari.html">Ders notları</Link></nav>
    <header className={styles.hero}>
      <p className={styles.eyebrow}>Çalışma rehberi · Tarih</p>
      <h1>İlk Türk Devletleri</h1>
      <p>Altı kavramı birbirine karıştırmadan öğren, Göktürk–Uygur sırasını oturt, sonra altı soruda kendini dene.</p>
      <nav className={styles.jump} aria-label="Bu sayfada">
        <a href="#kavramlar">Kavramlar</a><a href="#kronoloji">Kronoloji</a><a href="#mini-test">Mini testi çöz ↓</a>
      </nav>
    </header>

    <section id="kavramlar" className={styles.section}>
      <h2>Altı kavram, altı kısa cevap</h2>
      <dl className={styles.cards}>{terms.map(([id, term, definition, example, link]) =>
        <div className={styles.card} key={id}>
          <dt id={id}>{term}</dt><dd>{definition}</dd><dd className={styles.hint}>{example}</dd>
          {link && <dd><Link href={link}>Ayrıntılı rehberi oku →</Link></dd>}
        </div>
      )}</dl>
      <aside className={styles.note}><strong>Bir sofrada üç ayrı bilgi:</strong> Kimin nereye oturduğu <strong>orun</strong>, kime ne pay verildiği <strong>ülüş</strong>, boyla ilişkilendirilen kuş ise <strong>ongun</strong>. Kuş simgesi ile damga aynı şey değildir.</aside>
    </section>

    <section id="kronoloji" className={styles.section}>
      <h2>Göktürklerden Uygurlara kronoloji</h2>
      <p>Bu sıra yalnızca Orta Asya’daki seçili dört dönüm noktasını gösterir; bütün ilk Türk devletlerinin listesi değildir.</p>
      <ol className={styles.timeline}>{dates.map(([date, label, explanation]) => <li key={date}>
        <span>{date}</span><div><h3>{label}</h3><p>{explanation}</p></div>
      </li>)}</ol>
      <Link href="/p/tarih-kronolojisi.html">Tüm tarih kronolojisine git →</Link>
    </section>

    <section id="mini-test" className={styles.section}>
      <h2>Mini test: 6 soru</h2>
      <p>Her soruda bir seçenek işaretle. Sonunda doğru sayını ve her cevabın nedenini gör.</p>
      <StudyQuiz />
    </section>

    <section className={styles.section} aria-labelledby="kaynaklar">
      <h2 id="kaynaklar">Kaynaklar</h2>
      <ul className={styles.sources}>
        <li><a href="https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/9/tarih/files/basic-html/page117.html">MEB, Defterim Tarih 9: ilk Türk devletlerinde yönetim</a></li>
        <li><a href="https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/sanattarihi/sec/unite1/files/basic-html/page171.html">MEB, Sanat Tarihi 12: Göktürk kronolojisi</a></li>
        <li><a href="https://cdn2.islamansiklopedisi.org.tr/dosya/41/C41013514.pdf#page=3">TDV İslâm Ansiklopedisi, Uygurlar: 744 ve 840</a></li>
        <li><a href="https://islamansiklopedisi.org.tr/kurultay">TDV İslâm Ansiklopedisi, Kurultay</a></li>
        <li><a href="https://islamansiklopedisi.org.tr/ulus">TDV İslâm Ansiklopedisi, Ülüş</a> ve <a href="https://islamansiklopedisi.org.tr/cavuldur">Çavuldur</a></li>
      </ul>
      <Link href="/p/ders-notlari.html">Diğer tarih ders notları →</Link>
    </section>
  </main>;
}
