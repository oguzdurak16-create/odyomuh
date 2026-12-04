export const studyPath = '/ilk-turk-devletleri';
export const orunPath = '/2025/12/orun-ve-ulus-nedir-ilk-turk-devletlerinde-mevki-ve-pay-sistemi-ders-notu.html';
export const ongunPath = '/2025/12/ongun-turk-boylarinin-kutsal-damgalari-ve-totem-hayvanlari.html';

export const terms = [
  ['kut', 'Kut', 'Hükümdarın yönetme yetkisinin Tanrı tarafından verildiği inancı.', 'İpucu: Hükümdarın yönetme yetkisinin kaynağı soruluyorsa kut.'],
  ['tore', 'Töre', 'Toplumun ve devletin düzenini sağlayan gelenek ve kurallar bütünü.', 'İpucu: Yönetme yetkisi kut, yönetimde uyulan kurallar töredir.'],
  ['kurultay', 'Toy / kurultay', 'Devlet işlerinin görüşüldüğü meclis. Yetkileri dönem ve devlete göre değişirdi.', 'İpucu: İlk Türk devletlerinde meclis için “toy” adıyla da karşılaşırsın.'],
  ['orun', 'Orun', 'Kişinin mevkii ve buna göre oturduğu yer.', 'İpucu: Şölende kimin nerede oturacağı orunla ilgilidir.', orunPath],
  ['ulus', 'Ülüş', 'Bir kişinin veya boyun bölüşümden aldığı pay.', 'İpucu: Aynı şölende kime hangi et parçasının ayrıldığı ülüşle ilgilidir.', orunPath],
  ['ongun', 'Ongun / onkun', 'Oğuz boylarıyla ilişkilendirilen hayvan ya da kuş simgesi.', 'İpucu: Reşîdüddin’in Çavuldur kaydında sungur onkundur; damga ve şölen payı ayrı ayrı verilir.', ongunPath],
];

export const dates = [
  ['552', 'I. Göktürk Devleti', 'Bumin Kağan, Göktürk Devleti’ni kurdu.'],
  ['682', 'II. Göktürk Devleti', 'Kutluk (İlteriş) Kağan önderliğinde Göktürk devleti yeniden kuruldu.'],
  ['744', 'Uygur Kağanlığı', 'II. Göktürk Devleti sona erdi; Uygurlar Ötüken merkezli kağanlık kurdu.'],
  ['840', 'Ötüken Uygur Kağanlığı’nın sonu', 'Kırgızlar kağanlığa son verdi. Bu tarih Uygurların tarihinin bittiği anlamına gelmez.'],
];

export const questions = [
  { q:'Kağanın yönetme yetkisinin Tanrı tarafından verildiğine inanılması hangi kavramla açıklanır?', options:['Kut','Töre','Orun'], answer:0, why:'Kut, yönetme yetkisinin dayanağıdır; töre ise uyulan kurallardır.' },
  { q:'Bir şölen kaydında önce oturma yeri, sonra etten verilen pay yazıyor. Sıra hangisi?', options:['Ülüş – ongun','Orun – ülüş','Kut – töre'], answer:1, why:'Oturma yeri orunu, bölüşümden alınan pay ülüşü gösterir.' },
  { q:'Çavuldur boyu kaydında sungur hangi bilgiye karşılık gelir?', options:['Şölendeki paya','Geometrik damgaya','Onguna'], answer:2, why:'Sungur kuş simgesi, yani onkundur. Damga ve ülüş ayrı kayıtlardır.' },
  { q:'Devlet işlerinin görüşüldüğü meclis için hangi ad kullanılır?', options:['Toy','Ülüş','Töre'], answer:0, why:'Toy devlet meclisidir. Töre bir meclis değil, kurallar bütünüdür.' },
  { q:'I. Göktürk Devleti, II. Göktürk Devleti ve Uygur Kağanlığı’nın kuruluş sırası hangisi?', options:['682 → 552 → 744','552 → 744 → 682','552 → 682 → 744'], answer:2, why:'Göktürkler 552’de kuruldu, 682’de yeniden örgütlendi; 744’te Uygur Kağanlığı kuruldu.' },
  { q:'840 tarihi bu kronolojide neyi gösterir?', options:['Göktürklerin yeniden kuruluşunu','Ötüken Uygur Kağanlığı’nın sonunu','Bumin Kağan’ın tahta çıkışını'], answer:1, why:'840’ta Ötüken Uygur Kağanlığı sona erdi; Uygur tarihi ise devam etti.' },
];

export function gradeStudy(answers) {
  return questions.reduce((score, item, i) => score + Number(answers[i] === item.answer), 0);
}
