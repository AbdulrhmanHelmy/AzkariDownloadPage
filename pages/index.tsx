import Head from 'next/head';
import Image from 'next/image';
import { FiDownload, FiMenu, FiX } from 'react-icons/fi';
import { useState } from 'react';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <>
      <Head>
        <title>أذكاري - تطبيق الأذكار اليومية | حمل الآن مجاناً</title>
        <meta name="description" content="حمل تطبيق أذكاري الآن واجعل ذكر الله جزءاً من يومك. أذكار الصباح والمساء، أدعية متنوعة، تذكير يومي، وأكثر." />
        <meta name="keywords" content="أذكار، أدعية، إسلام، تطبيق إسلامي، ذكر الله، أذكار الصباح، أذكار المساء، تطبيق أذكار، أذكار يومية، دعاء، قرآن" />
        <meta name="author" content="أذكاري" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="Arabic" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        
        {/* Open Graph Meta Tags */}
        <meta property="og:title" content="أذكاري - تطبيق الأذكار اليومية | حمل الآن مجاناً" />
        <meta property="og:description" content="حمل تطبيق أذكاري الآن واجعل ذكر الله جزءاً من يومك. أذكار الصباح والمساء، أدعية متنوعة، تذكير يومي، وأكثر." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://azkari-app.com" />
        <meta property="og:image" content="/logo.png" />
        <meta property="og:image:alt" content="تطبيق أذكاري - الأذكار اليومية" />
        <meta property="og:site_name" content="أذكاري" />
        <meta property="og:locale" content="ar_SA" />
        
        {/* Twitter Card Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="أذكاري - تطبيق الأذكار اليومية" />
        <meta name="twitter:description" content="حمل تطبيق أذكاري الآن واجعل ذكر الله جزءاً من يومك" />
        <meta name="twitter:image" content="/logo.png" />
        <meta name="twitter:image:alt" content="تطبيق أذكاري" />
        
        {/* Additional SEO Meta Tags */}
        <meta name="theme-color" content="#10b981" />
        <meta name="msapplication-TileColor" content="#10b981" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="أذكاري" />
        
        {/* Canonical URL */}
        <link rel="canonical" href="https://azkari-app.com" />
        
        {/* Favicons */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/logo.png" />
        
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MobileApplication",
              "name": "أذكاري - تطبيق الأذكار اليومية",
              "description": "تطبيق إسلامي للأذكار اليومية وأذكار الصباح والمساء والأدعية المتنوعة من القرآن والسنة",
              "applicationCategory": "LifestyleApplication",
              "operatingSystem": "Android",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD"
              },
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.8",
                "ratingCount": "1000"
              },
              "author": {
                "@type": "Organization",
                "name": "أذكاري"
              },
              "downloadUrl": "https://expo.dev/artifacts/eas/wGogpxtNKeDjNyA8cVzFGi.apk",
              "screenshot": "/app-mockup.svg",
              "featureList": [
                "أذكار الصباح والمساء",
                "أدعية متنوعة من القرآن والسنة",
                "تذكير يومي للأذكار",
                "تصميم بسيط وسهل الاستخدام"
              ]
            })
          }}
        />
      </Head>

      {/* Header */}
      <header className="header">
        <div className="header-content">
          <a href="#" className="logo">
            <Image src="/logo.png" alt="أذكاري" width={40} height={40} />
          </a>
          <nav className="nav">
            <a href="#features">المميزات</a>
            <a href="#screenshots">الصور</a>
            <a href="#download">التحميل</a>
          </nav>
          <button className="mobile-menu-button" onClick={toggleMobileMenu}>
            {mobileMenuOpen ? <FiX /> : <FiMenu />}
          </button>
          <nav className={`mobile-nav ${mobileMenuOpen ? 'active' : ''}`}>
            <a href="#features" onClick={() => setMobileMenuOpen(false)}>المميزات</a>
            <a href="#screenshots" onClick={() => setMobileMenuOpen(false)}>الصور</a>
            <a href="#download" onClick={() => setMobileMenuOpen(false)}>التحميل</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">📿 حمل تطبيق أذكاري الآن</h1>
            <p className="hero-subtitle">
              اجعل ذكر الله جزءاً من يومك مع تطبيق أذكاري. أذكار الصباح والمساء، 
              أدعية متنوعة من القرآن والسنة، وتذكير يومي لتبقى على صلة دائمة بالله.
            </p>
            <div className="hero-buttons">
              <a href="https://expo.dev/artifacts/eas/wGogpxtNKeDjNyA8cVzFGi.apk" className="btn-primary">
                <FiDownload />
                حمل للأندرويد
              </a>
              <a href="https://expo.dev/artifacts/eas/wGogpxtNKeDjNyA8cVzFGi.apk" className="btn-secondary">
                <FiDownload />
                حمل للآيفون
              </a>
            </div>
          </div>
          <div className="hero-mockup">
            <Image 
              src="/app-mockup.svg" 
              alt="تطبيق أذكاري" 
              className="mockup-image"
              width={300}
              height={600}
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="container">
          <h2 className="section-title">مميزات التطبيق</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🌅</div>
              <h3 className="feature-title">أذكار الصباح والمساء</h3>
              <p className="feature-description">
                أذكار مأثورة من القرآن والسنة لبداية ونهاية يومك بذكر الله والدعاء
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📖</div>
              <h3 className="feature-title">أدعية متنوعة</h3>
              <p className="feature-description">
                مجموعة شاملة من الأدعية والأذكار لجميع المناسبات والأوقات
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔔</div>
              <h3 className="feature-title">تذكير يومي</h3>
              <p className="feature-description">
                تنبيهات ذكية لتذكيرك بأوقات الأذكار وعدم نسيان ذكر الله
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3 className="feature-title">خفيف وسهل الاستخدام</h3>
              <p className="feature-description">
                تصميم بسيط وأنيق يجعل استخدام التطبيق سهلاً ومريحاً للجميع
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Screenshots Section */}
      <section id="screenshots" className="screenshots">
        <div className="container">
          <h2 className="section-title">صور من التطبيق</h2>
          <div className="screenshots-carousel">
            <div className="screenshot-item">
              <Image src="/app-mockup.svg" alt="الشاشة الرئيسية" width={250} height={500} />
            </div>
            <div className="screenshot-item">
              <Image src="/app-mockup.svg" alt="أذكار الصباح" width={250} height={500} />
            </div>
            <div className="screenshot-item">
              <Image src="/app-mockup.svg" alt="الإعدادات" width={250} height={500} />
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section id="download" className="cta">
        <div className="cta-content">
          <h2 className="cta-title">
            &ldquo;وَاذْكُر رَّبَّكَ فِي نَفْسِكَ تَضَرُّعًا وَخِيفَةً&rdquo;
          </h2>
          <p className="cta-subtitle">
            لا تدع يومك يمر دون ذكر الله. حمل تطبيق أذكاري الآن واجعل الذكر والدعاء 
            جزءاً لا يتجزأ من حياتك اليومية. اتبع سنة النبي ﷺ في الأذكار والأدعية.
          </p>
          <a href="https://expo.dev/artifacts/eas/wGogpxtNKeDjNyA8cVzFGi.apk" className="btn-primary">
            <FiDownload />
            حمل التطبيق مجاناً
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>أذكاري</h3>
            <p>تطبيق الأذكار اليومية لجعل ذكر الله جزءاً من حياتك</p>
          </div>
          <div className="footer-section">
            <h3>روابط مهمة</h3>
            <ul className="footer-links">
              <li><a href="#">سياسة الخصوصية</a></li>
              <li><a href="#">شروط الاستخدام</a></li>
              <li><a href="#">اتصل بنا</a></li>
              <li><a href="#">الدعم الفني</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>التحميل</h3>
            <ul className="footer-links">
              <li><a href="https://expo.dev/artifacts/eas/wGogpxtNKeDjNyA8cVzFGi.apk">متجر جوجل بلاي</a></li>
              <li><a href="https://expo.dev/artifacts/eas/wGogpxtNKeDjNyA8cVzFGi.apk">متجر آب ستور</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 أذكاري. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </>
  );
}