import CoffeeAtlas from '@/components/CoffeeAtlas';

const origins = [
  { name: 'إثيوبيا', region: 'سيداما · ييرغاتشيف · قوجي', note: 'موطن تاريخي للقهوة العربية، بنكهات زهرية وفاكهية.', coords: [38.45, 6.2], variety: 'Heirloom', process: 'مغسول / طبيعي' },
  { name: 'اليمن', region: 'حراز · بني مطر · ريمة', note: 'مدرجات جبلية وسلالات محلية عريقة.', coords: [43.7, 15.5], variety: 'Yemeni landraces', process: 'مجفف طبيعي' },
  { name: 'كينيا', region: 'كيرينياغا · نييري · كيامبو', note: 'قهوة واضحة الحموضة وغنية بالتوتيات.', coords: [37.1, -0.5], variety: 'SL28 / SL34', process: 'مغسول' },
  { name: 'كولومبيا', region: 'هويلا · نارينيو · كاوكا', note: 'تنوع مرتفعات ومزارع صغيرة كثيرة.', coords: [-75.7, 2.6], variety: 'Caturra / Castillo', process: 'مغسول / عسلي' },
  { name: 'البرازيل', region: 'سيرادو · ميناس جيرايس', note: 'منتج رئيسي للقهوة بنكهات مكسرات وشوكولاتة.', coords: [-47.5, -18.7], variety: 'Bourbon / Mundo Novo', process: 'طبيعي / مجفف' },
  { name: 'غواتيمالا', region: 'أنتيغوا · هويهويتينانغو', note: 'مرتفعات بركانية وتنوع كبير في الأكواب.', coords: [-91.4, 15.4], variety: 'Bourbon / Caturra', process: 'مغسول' },
  { name: 'إندونيسيا', region: 'آتشيه · سومطرة · جاوة', note: 'قوام ممتلئ ونكهات عشبية وتوابل.', coords: [97.2, 4.7], variety: 'Typica / local', process: 'تقشير رطب' },
];

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark">Y</span><span>YUBAR<small>COFFEE HOUSE & ROASTERY</small></span></a>
        <nav><a href="#atlas">أطلس القهوة</a><a href="#origins">بلدان المنشأ</a><a href="#story">قصتنا</a></nav>
        <a className="header-cta" href="#origins">اكتشف القهوة <span>↗</span></a>
      </header>

      <section className="hero" id="story">
        <div className="hero-copy">
          <span className="eyebrow"><i/> من المزرعة إلى فنجانك</span>
          <h1>كل حبة قهوة<br/><em>لها حكاية.</em></h1>
          <p>رحلة عبر الجبال والمزارع والمناطق التي تصنع شخصية القهوة. اكتشف أصول البن حول العالم مع YUBAR.</p>
          <a className="primary-cta" href="#atlas">استكشف أطلس القهوة <span>←</span></a>
        </div>
        <div className="hero-art">
          <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
          <div className="coffee-seal"><span>Y</span><small>ORIGIN<br/>MATTERS</small></div>
          <div className="hero-caption">SPECIALTY COFFEE · EST. YUBAR</div>
        </div>
      </section>

      <section className="atlas-section" id="atlas">
        <div className="section-heading"><div><span className="eyebrow">THE COFFEE WORLD</span><h2>أطلس <em>المنشأ</em></h2></div><p>خريطة جغرافية تفاعلية تعرض مناطق إنتاج القهوة المعروفة. اضغط على أي نقطة لاستكشاف المنطقة.</p></div>
        <CoffeeAtlas origins={origins} />
        <div className="map-note">الخريطة مبنية على بيانات خرائط OpenStreetMap عبر OpenFreeMap. العلامات تمثل مناطق منشأ عامة وليست إحداثيات مزارع محددة.</div>
      </section>

      <section className="origins-section" id="origins">
        <div className="section-heading"><div><span className="eyebrow">TRACE THE ORIGIN</span><h2>من أين <em>تأتي النكهة؟</em></h2></div><p>معلومات تعريفية عن أشهر مناطق زراعة البن وأصنافه وطرق معالجته.</p></div>
        <div className="origin-grid">
          {origins.map((o, i) => <article className="origin-card" key={o.name}>
            <span className="origin-index">0{i+1}</span><h3>{o.name}</h3><p className="region">{o.region}</p><p>{o.note}</p>
            <div className="origin-meta"><span>الأصناف</span><b>{o.variety}</b><span>المعالجة</span><b>{o.process}</b></div>
          </article>)}
        </div>
      </section>
      <footer><a className="brand" href="#"><span className="brand-mark">Y</span><span>YUBAR<small>COFFEE HOUSE & ROASTERY</small></span></a><span>قهوة لها أصل، وحكاية تستحق أن تُروى.</span><span>© YUBAR</span></footer>
    </main>
  );
}
