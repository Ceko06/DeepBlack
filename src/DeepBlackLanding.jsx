import { useEffect, useRef, useState } from "react";
import {
  Mic,
  ArrowUp,
  Box,
  BarChart3,
  ShieldCheck,
  Send,
  ChevronDown,
  ArrowRight,
  CheckCircle2,
  PhoneCall,
  Bot,
  Server,
  Star,
  Home,
  TrendingUp,
  TrendingDown,
  CheckCheck,
  Globe,
  Mail,
  MapPin,
  Copy,
  Check,
  Plus,
  Minus,
  LocateFixed,
  Headphones,
  FileSearch,
  Puzzle,
  Cloud,
  Users,
} from "lucide-react";

/* ---------- Statik arka plan: uzay, gezegen yayı ---------- */
const BG_IMAGE = "/assets/space-bg3.png";

/* Yıldızların üstünde parıltı efektleri (konumlar görseldeki parlak noktalara göre) */
const SPARKLES = [
  { x: "63%", y: "19%", s: 22, dur: "3.2s", delay: "0s" },
  { x: "78%", y: "40%", s: 16, dur: "4.1s", delay: "1.2s" },
  { x: "12%", y: "34%", s: 14, dur: "5s", delay: "0.6s" },
  { x: "22%", y: "15%", s: 10, dur: "4.4s", delay: "2.1s" },
  { x: "88%", y: "13%", s: 12, dur: "3.8s", delay: "1.7s" },
  { x: "92%", y: "55%", s: 10, dur: "5.4s", delay: "0.3s" },
  { x: "38%", y: "9%", s: 9, dur: "4.8s", delay: "2.8s" },
  { x: "70%", y: "7%", s: 11, dur: "3.5s", delay: "3.4s" },
];

function Sparkles() {
  return (
    <div className="absolute inset-0" style={{ pointerEvents: "none" }}>
      {SPARKLES.map((p, i) => (
        <svg
          key={i}
          className="absolute"
          viewBox="0 0 24 24"
          style={{
            left: p.x,
            top: p.y,
            width: p.s,
            height: p.s,
            animation: `sparkle ${p.dur} ease-in-out ${p.delay} infinite`,
            filter: "drop-shadow(0 0 6px rgba(167,139,250,0.9))",
          }}
        >
          <path
            d="M12 0c.8 6.5 4.7 10.4 12 12-7.3 1.6-11.2 5.5-12 12-.8-6.5-4.7-10.4-12-12C7.3 10.4 11.2 6.5 12 0z"
            fill="white"
          />
        </svg>
      ))}
    </div>
  );
}

function SpaceVideo() {
  return (
    <div
      className="fixed inset-0"
      style={{ zIndex: 0, background: "#04030a", overflow: "hidden" }}
    >
      <img
        src={BG_IMAGE}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        draggable="false"
      />
      {/* Okunabilirlik için hafif karartma + kenar vinyeti */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(4,3,10,0.15) 0%, rgba(4,3,10,0.55) 75%, rgba(4,3,10,0.85) 100%)",
        }}
      />
      <Sparkles />
    </div>
  );
}

/* ---------- Logo: db-logo2.png'den türetilmiş şeffaf versiyon ---------- */
function Logo({ size = "large" }) {
  return (
    <div className="flex flex-col items-center select-none">
      <img
        src="/assets/deepblacklogo-02.svg"
        alt="DeepBlack — AI Solutions"
        className={size === "large" ? "w-24 md:w-28 h-auto" : "w-[72px] h-auto"}
        draggable="false"
      />
    </div>
  );
}

/* ---------- Parlayan yıldız ikonu ---------- */
function GlowStar({ size = 18 }) {
  return (
    <img
      src="/assets/deepblacklogo.svg"
      alt=""
      width={size}
      height={size}
      draggable="false"
      className="select-none"
      style={{
        animation: "starPulse 2.5s ease-in-out infinite",
        filter:
          "drop-shadow(0 0 3px rgba(255,255,255,0.9)) drop-shadow(0 0 8px rgba(196,181,253,0.9)) drop-shadow(0 0 18px rgba(167,139,250,0.9)) drop-shadow(0 0 32px rgba(139,124,248,0.6))",
      }}
    />
  );
}

/* ---------- Soru kutusu (her iki görünümde ortak) ---------- */
function QuestionBar({ query, setQuery, onSubmit, autoFocus = false }) {
  return (
    <div
      className="flex items-center gap-3 rounded-full px-3 py-3 backdrop-blur-md"
      style={{
        background: "rgba(18,14,32,0.65)",
        border: "1px solid rgba(139,124,248,0.30)",
        boxShadow: "0 0 40px rgba(109,93,246,0.12)",
      }}
    >
      <div
        className="flex items-center justify-center rounded-full shrink-0"
        style={{
          width: 46,
          height: 46,
          border: "1px solid rgba(167,139,250,0.5)",
          background: "rgba(139,124,248,0.08)",
          boxShadow:
            "0 0 18px rgba(167,139,250,0.35), inset 0 0 12px rgba(167,139,250,0.15)",
        }}
      >
        <GlowStar size={30} />
      </div>
      <input
        value={query}
        autoFocus={autoFocus}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSubmit()}
        placeholder="DeepBlack hakkında öğrenmek istediklerinizi buradan sorun"
        className="flex-1 bg-transparent outline-none text-gray-200 placeholder-gray-500 text-sm md:text-base"
      />
      <button
        className="p-2 text-gray-400 hover:text-gray-200 transition-colors"
        aria-label="Sesli soru"
      >
        <Mic size={20} />
      </button>
      <button
        onClick={onSubmit}
        aria-label="Gönder"
        className="flex items-center justify-center rounded-full shrink-0 transition-transform hover:scale-105"
        style={{
          width: 46,
          height: 46,
          background: "linear-gradient(135deg, #6d5df6, #5b4bd8)",
          boxShadow: "0 0 24px rgba(109,93,246,0.5)",
        }}
      >
        <ArrowUp size={20} color="white" />
      </button>
    </div>
  );
}

/* ---------- Çözüm içerikleri ---------- */
const IMG_BASE = "https://d8j0ntlcm91z4.cloudfront.net/user_3Ea4Ucq9q8dHQz4FugJ7kJQTiWK/";

const SOLUTIONS = [
  {
    id: "cagri-asistani",
    icon: PhoneCall,
    image: IMG_BASE + "hf_20260707_123502_4f6faaa2-7233-486c-b928-9eb218941207.png",
    thumb: IMG_BASE + "hf_20260707_123502_4f6faaa2-7233-486c-b928-9eb218941207_min.webp",
    title: "Çağrı Merkezi Asistanı",
  
    desc: "Yapay zekâ ajan teknolojileri ile müşteri hizmetleri süreçlerini otomatikleştirir. Doğal dil anlayabilen akıllı asistanlar sayesinde müşterilere hızlı, doğru ve kesintisiz destek sunar.",
    features: [
      "Doğal Dil Anlama (NLP)",
      "Çok Kanallı Destek",
      "Gerçek Zamanlı Öneriler",
      "Otomatik Bilet Yönetimi",
      "Veri Odaklı Analiz",
    ],
    benefits: [
      "İlk çağrıda çözüm oranını artırır.",
      "Ortalama görüşme süresini azaltır.",
      "Müşteri memnuniyetini yükseltir.",
      "Operasyonel verimliliği artırır.",
    ],
    stats: [
      { label: "CANLI ANALİZ", sub: "İlk Çağrıda Çözüm Oranı", value: "%85", trend: "+18%", dir: "up", spark: true },
      { label: "ORTALAMA GÖRÜŞME SÜRESİ", value: "04:32", trend: "-12%", dir: "down" },
      { label: "MÜŞTERİ MEMNUNİYETİ", value: "4.7 / 5", stars: 4.7 },
    ],
  },
  {
    id: "kalite-analizi",
    icon: BarChart3,
    image: IMG_BASE + "hf_20260707_123515_0c9f7efc-9792-4f50-8fa9-b4fba163d4f0.png",
    thumb: IMG_BASE + "hf_20260707_123515_0c9f7efc-9792-4f50-8fa9-b4fba163d4f0_min.webp",
    title: "Çağrı Merkezi Kalite Analizi",
    short: "",
    desc: "Tüm müşteri görüşmelerini yapay zekâ ile otomatik analiz eder. Duygu analizi, konuşma analitiği ve otomatik puanlama ile kalite süreçlerini uçtan uca dijitalleştirir.",
    features: [
      "Konuşma Analitiği",
      "Duygu Analizi",
      "Otomatik Kalite Puanlama",
      "Uyumluluk Denetimi",
      "Trend ve Performans Raporları",
    ],
    benefits: [
      "Görüşmelerin %100'ünü denetler.",
      "Kalite değerlendirme süresini kısaltır.",
      "Riskleri erken aşamada tespit eder.",
      "Temsilci koçluğunu verimli hale getirir.",
    ],
    stats: [
      { label: "ANALİZ KAPSAMI", sub: "Denetlenen Görüşme Oranı", value: "%100", trend: "+64%", dir: "up", spark: true },
      { label: "ORTALAMA KALİTE PUANI", value: "92", trend: "+9%", dir: "up" },
      { label: "DENETİM SÜRESİ", value: "-70%", trend: "-70%", dir: "down" },
    ],
  },
  {
    id: "kurumsal-chatbot",
    icon: Bot,
    image: IMG_BASE + "hf_20260707_123525_17521a94-ea70-4047-9a82-42a3312e857f.png",
    thumb: IMG_BASE + "hf_20260707_123525_17521a94-ea70-4047-9a82-42a3312e857f_min.webp",
    title: "Kurumsal Yapay Zekâ Chatbot",
    short: "",
    desc: "Kurumunuzun bilgi tabanıyla beslenen, güvenli ve özelleştirilebilir yapay zekâ asistanı. Çalışanlarınıza ve müşterilerinize kurumsal bilgiye dayalı doğru yanıtlar sunar.",
    features: [
      "Kurumsal Bilgi Tabanı (RAG)",
      "Rol Bazlı Erişim Kontrolü",
      "Çok Dilli Destek",
      "Kurumsal Sistem Entegrasyonları",
      "Sürekli Öğrenme",
    ],
    benefits: [
      "Bilgiye erişim süresini kısaltır.",
      "Destek taleplerini azaltır.",
      "Kurumsal bilgiyi güvenle kullanır.",
      "7/24 tutarlı yanıt sağlar.",
    ],
    stats: [
      { label: "YANIT DOĞRULUĞU", sub: "Bilgi Tabanı Eşleşmesi", value: "%94", trend: "+11%", dir: "up", spark: true },
      { label: "ORTALAMA YANIT SÜRESİ", value: "1.8 sn", trend: "-40%", dir: "down" },
      { label: "KULLANICI MEMNUNİYETİ", value: "4.6 / 5", stars: 4.6 },
    ],
  },
  {
    id: "kurum-ici-platform",
    icon: Server,
    image: IMG_BASE + "hf_20260707_123535_b1088e90-e6c4-44e7-a709-50f60cbaf7e5.png",
    thumb: IMG_BASE + "hf_20260707_123535_b1088e90-e6c4-44e7-a709-50f60cbaf7e5_min.webp",
    title: "Kurum İçi Yapay Zekâ Chat Platformu",
    short: "",
    desc: "Verileriniz kurumunuzdan dışarı çıkmadan çalışan, on-premise kurulan kapalı devre yapay zekâ platformu. Maksimum veri gizliliği gerektiren kurumlar için tasarlandı.",
    features: [
      "On-Premise Kurulum",
      "Tam Veri Gizliliği",
      "Açık Kaynak Model Desteği",
      "LDAP / SSO Entegrasyonu",
      "Ölçeklenebilir Mimari",
    ],
    benefits: [
      "Veriler kurum dışına çıkmaz.",
      "Mevzuat uyumluluğunu kolaylaştırır.",
      "Modeller kuruma özel eğitilir.",
      "Tam kontrol ve denetim sağlar.",
    ],
    stats: [
      { label: "VERİ GİZLİLİĞİ", sub: "Kurum İçinde Kalan Veri", value: "%100", spark: true },
      { label: "KURULUM SÜRESİ", value: "2-4 hafta" },
      { label: "UPTIME", value: "%99.9", trend: "+0.4%", dir: "up" },
    ],
  },
];

const FOLLOW_UPS = [
  "Çağrı Merkezi Asistanı nasıl çalışıyor?",
  "Kurumsal Asistan kimler için uygun?",
  "Çözümler özelleştirilebilir mi?",
];

const SOLUTIONS_ANSWER =
  "DeepBlack, kurumların ihtiyaçlarına göre özelleştirilebilen dört ana yapay zekâ çözümü sunar.";
const GENERIC_TITLE = "Yapay Zekâ ile İş Süreçlerini Dönüştürün";
const GENERIC_ANSWER =
  "DeepBlack, kurumların yapay zekâ teknolojilerini güvenli, ölçeklenebilir ve iş süreçlerine entegre şekilde kullanmasını sağlayan kurumsal yapay zekâ çözümleri geliştirir.\n\nMüşteri hizmetlerinden kurum içi bilgi yönetimine, kalite analizinden yapay zekâ ajanlarına kadar birçok alanda işletmelerin verimliliğini artıran çözümler sunar. Gelişmiş büyük dil modelleri (LLM), doğal dil işleme (NLP) ve yapay zekâ ajan teknolojilerini kullanarak kurumların dijital dönüşümünü hızlandırır.";
const GENERIC_FOLLOW_UPS = [
  "Çözümleriniz neler?",
  "Hangi sektörlere hizmet veriyorsunuz?",
  "Neden DeepBlack?",
  "İletişim bilgilerinizi paylaşır mısınız?",
];
const CONTACT_ANSWER =
  "Elbette, bizimle aşağıdaki iletişim kanallarından her zaman iletişime geçebilirsiniz.";

const CONTACT_ITEMS = [
  { icon: Globe, label: "Web sitesi", value: "www.deepblack.com.tr" },
  { icon: Mail, label: "E-posta", value: "info@deepblack.com.tr" },
  { icon: MapPin, label: "Adres", value: "Farilya Plaza, Çukurambar, Ankara" },
];

const CONTACT_FOLLOW_UPS = [
  "Çözümleriniz neler?",
  "Hangi alanlarda çözüm sunuyorsunuz?",
  "Neden DeepBlack?",
  "Çözümler nasıl entegre ediliyor?",
];

/* ---------- Sektörler / hizmet alanları ---------- */
const SECTORS_ANSWER =
  "DeepBlack çözümleri belirli bir sektöre sınırlı değildir. Kurumların müşteri hizmetleri, kalite analizi, bilgi yönetimi ve güvenli yapay zekâ kullanımı gibi ihtiyaçlarına göre özelleştirilir.";

const SECTOR_ITEMS = [
  {
    icon: Headphones,
    title: "Müşteri Hizmetleri Süreçleri",
    desc: "Yapay zekâ ajanları ile müşteri hizmetleri süreçlerini otomatikleştirir, hızlı ve kesintisiz destek sunar.",
  },
  {
    icon: BarChart3,
    title: "Çağrı Merkezi Kalite Analizi",
    desc: "Müşteri temsilcileri ve müşteriler arasındaki görüşmeleri otomatik olarak değerlendirir, kalite standartlarını ve operasyonel performansı destekler.",
  },
  {
    icon: FileSearch,
    title: "Kurumsal Bilgi Yönetimi",
    desc: "Kurumun kendi bilgi kaynaklarıyla çalışan yapay zekâ asistanı sayesinde çalışanların ve müşterilerin doğru bilgiye saniyeler içinde ulaşmasını sağlar.",
  },
  {
    icon: ShieldCheck,
    title: "Güvenli Kurum İçi Yapay Zekâ",
    desc: "İnternete kapalı, kurumun kendi altyapısında çalışan LLM platformu ile hassas verilerin kurum dışına çıkmadan kullanılmasını sağlar.",
  },
  {
    icon: Bot,
    title: "Yapay Zekâ Ajanları",
    desc: "Verimlilik ve müşteri deneyimini artıran yapay zekâ ajanları ile tekrar eden süreçleri daha akıllı hale getirir.",
  },
  {
    icon: Puzzle,
    title: "Sistem Entegrasyonu",
    desc: "Mevcut sistemlerle kolay entegre olan, bulut veya kurum içi kullanım seçenekleri sunan ölçeklenebilir yapay zekâ mimarisi sağlar.",
  },
];

const SECTOR_FOLLOW_UPS = [
  "Çözümleriniz neler?",
  "Neden DeepBlack?",
  "İletişim bilgilerinizi paylaşır mısınız?",
];

/* ---------- Neden DeepBlack ---------- */
const WHY_ANSWER =
  "DeepBlack, kurumların ihtiyaçlarına özel yapay zekâ çözümleri sunarak iş süreçlerini daha akıllı, hızlı ve güvenli hale getirir.";

const WHY_ITEMS = [
  {
    icon: Users,
    title: "Kurumsal İhtiyaçlara Özel",
    desc: "Her kurumun ihtiyacına göre özelleştirilen çözümler sunar, süreçlerinize tam uyum sağlar.",
  },
  {
    icon: ShieldCheck,
    title: "Güvenli ve Ölçeklenebilir Mimari",
    desc: "Veri güvenliğinizi önceliklendirir, kurumunuzla birlikte büyüyen esnek ve sağlam bir altyapı sunar.",
  },
  {
    icon: Puzzle,
    title: "Kolay Entegrasyon",
    desc: "Mevcut sistemlerinizle kolayca entegre olur, iş akışınızı kesintiye uğratmadan değer üretmeye başlar.",
  },
  {
    icon: Cloud,
    title: "Bulut veya On-Premise Kullanım",
    desc: "İhtiyacınıza göre bulut veya kurum içi (on-premise) altyapıda esnek kullanım seçenekleri sunar.",
  },
  {
    icon: Bot,
    title: "Yapay Zekâ Ajanları",
    desc: "Akıllı ajanlar ile tekrarlayan görevleri otomatikleştirir, çalışanlarınızın daha stratejik işlere odaklanmasını sağlar.",
  },
  {
    icon: TrendingUp,
    title: "Verimlilik ve Müşteri Deneyimi",
    desc: "Süreçlerinizi hızlandırır, hataları azaltır ve müşteri deneyimini en üst seviyeye taşır.",
  },
];

const WHY_FOLLOW_UPS = [
  "Çözümlerimiz neler?",
  "Hangi alanlarda çözüm sunuyoruz?",
  "DeepBlack nasıl çalışır?",
  "Çözümler nasıl entegre ediliyor?",
];

const now = () =>
  new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });

/* ---------- Küçük yardımcı bileşenler (sohbet görünümü) ---------- */
function MiniSparkline() {
  return (
    <svg viewBox="0 0 120 36" className="w-full h-9 mt-2">
      <polyline
        points="0,30 15,26 30,28 45,20 60,24 75,14 90,18 105,8 120,4"
        fill="none"
        stroke="#a78bfa"
        strokeWidth="2"
        strokeLinecap="round"
        style={{ filter: "drop-shadow(0 0 4px rgba(167,139,250,0.8))" }}
      />
    </svg>
  );
}

function StarRating({ value }) {
  return (
    <div className="flex gap-1 mt-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={16}
          color="#a78bfa"
          fill={i <= Math.round(value) ? "#a78bfa" : "transparent"}
        />
      ))}
    </div>
  );
}

function StatCard({ stat }) {
  return (
    <div
      className="rounded-xl px-4 py-3 backdrop-blur-sm"
      style={{
        background: "rgba(10,7,20,0.75)",
        border: "1px solid rgba(139,124,248,0.22)",
      }}
    >
      <div className="text-[10px] text-gray-500" style={{ letterSpacing: "0.15em" }}>
        {stat.label}
      </div>
      {stat.sub && <div className="text-[11px] text-gray-400 mt-0.5">{stat.sub}</div>}
      <div className="flex items-center gap-2 mt-1">
        <span className="text-2xl text-white font-light">{stat.value}</span>
        {stat.trend && (
          <span
            className="flex items-center gap-0.5 text-xs"
            style={{ color: stat.dir === "down" ? "#7dd3fc" : "#86efac" }}
          >
            {stat.dir === "down" ? <TrendingDown size={13} /> : <TrendingUp size={13} />}
            {stat.trend.replace(/^[+-]/, stat.dir === "down" ? "↓" : "↑")}
          </span>
        )}
      </div>
      {stat.stars && <StarRating value={stat.stars} />}
      {stat.spark && <MiniSparkline />}
    </div>
  );
}

/* ---------- İletişim görünümü bileşenleri (harita + bilgi kartları) ---------- */
function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <button
      onClick={copy}
      aria-label="Kopyala"
      className="p-2 rounded-lg transition-colors text-gray-500 hover:text-gray-200 shrink-0"
    >
      {copied ? <Check size={16} color="#a78bfa" /> : <Copy size={16} />}
    </button>
  );
}

function MapControls() {
  const btn = {
    background: "rgba(18,14,32,0.85)",
    border: "1px solid rgba(139,124,248,0.3)",
  };
  return (
    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-3">
      <div className="flex flex-col rounded-xl overflow-hidden" style={btn}>
        <button className="p-2.5 text-gray-300 hover:text-white" aria-label="Yakınlaştır">
          <Plus size={16} />
        </button>
        <div style={{ height: 1, background: "rgba(139,124,248,0.25)" }} />
        <button className="p-2.5 text-gray-300 hover:text-white" aria-label="Uzaklaştır">
          <Minus size={16} />
        </button>
      </div>
      <button className="p-2.5 rounded-xl text-gray-300 hover:text-white" style={btn} aria-label="Konumum">
        <LocateFixed size={16} />
      </button>
    </div>
  );
}

function ContactMap() {
  return (
    <div
      className="relative rounded-3xl overflow-hidden"
      style={{ border: "1px solid rgba(139,124,248,0.25)", background: "#0b0820", minHeight: 260 }}
    >
      <svg viewBox="0 0 900 340" className="w-full h-full block" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="mapGlow" cx="70%" cy="45%" r="70%">
            <stop offset="0%" stopColor="rgba(76,60,180,0.28)" />
            <stop offset="100%" stopColor="rgba(11,8,32,0)" />
          </radialGradient>
        </defs>
        <rect width="900" height="340" fill="#0d0a22" />
        <rect width="900" height="340" fill="url(#mapGlow)" />

        {/* İkincil sokaklar */}
        <g stroke="rgba(139,124,248,0.16)" strokeWidth="2" fill="none">
          <path d="M120 0 L60 340" />
          <path d="M260 0 L200 340" />
          <path d="M420 0 L380 340" />
          <path d="M560 0 L540 340" />
          <path d="M700 0 L720 340" />
          <path d="M0 70 L900 40" />
          <path d="M0 150 L900 130" />
          <path d="M480 230 Q700 210 900 240" />
        </g>
        {/* 1443. Cd. */}
        <path d="M470 0 L430 340" stroke="rgba(167,139,250,0.35)" strokeWidth="4" fill="none" />
        {/* 1428. Cd. */}
        <path d="M760 60 L790 340" stroke="rgba(167,139,250,0.35)" strokeWidth="4" fill="none" />
        {/* D200 / Eskişehir Yolu */}
        <path d="M0 210 Q450 250 900 330" stroke="rgba(109,93,246,0.55)" strokeWidth="14" fill="none" />
        <path d="M0 210 Q450 250 900 330" stroke="rgba(196,181,253,0.5)" strokeWidth="1.5" strokeDasharray="14 12" fill="none" />

        {/* Etiketler */}
        <g fill="#9ca3af" fontFamily="inherit">
          <text x="230" y="105" fontSize="17" fill="#c4b5fd">Çukurambar</text>
          <text x="770" y="60" fontSize="17" fill="#c4b5fd">Ümitköy</text>
          <text x="452" y="70" fontSize="12" transform="rotate(-80 452 70)">1443. Cd.</text>
          <text x="778" y="200" fontSize="12" transform="rotate(78 778 200)">1428. Cd.</text>
          <text x="628" y="146" fontSize="12">1428. Cd.</text>
          <text x="628" y="162" fontSize="12">Mahallesi</text>
          <text x="560" y="296" fontSize="15" fill="#d1d5db" transform="rotate(7 560 296)">Eskişehir Yolu</text>
        </g>
        {/* D200 rozeti */}
        <g transform="translate(120,196)">
          <rect x="-4" y="-16" rx="6" width="62" height="26" fill="#1e1b4b" stroke="rgba(167,139,250,0.6)" />
          <text x="27" y="3" fontSize="14" fill="#e9d5ff" textAnchor="middle" fontWeight="600">D200</text>
        </g>

        {/* Pin: halka + damla + yıldız */}
        <g transform="translate(600,130)">
          <ellipse cx="0" cy="66" rx="34" ry="10" fill="rgba(167,139,250,0.18)">
            <animate attributeName="rx" values="26;40;26" dur="2.6s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.5;0.15;0.5" dur="2.6s" repeatCount="indefinite" />
          </ellipse>
          <ellipse cx="0" cy="66" rx="16" ry="5" fill="rgba(167,139,250,0.35)" />
          <path
            d="M0 64 C-20 40 -30 28 -30 12 A30 30 0 1 1 30 12 C30 28 20 40 0 64 Z"
            fill="rgba(18,14,32,0.9)"
            stroke="#a78bfa"
            strokeWidth="3"
            style={{ filter: "drop-shadow(0 0 12px rgba(167,139,250,0.8))" }}
          />
          <image
            href="/assets/deepblacklogo.svg"
            x="-19"
            y="-9"
            width="38"
            height="38"
            style={{ filter: "drop-shadow(0 0 6px rgba(196,181,253,0.9))" }}
          />
        </g>
      </svg>
      <MapControls />
    </div>
  );
}

function ContactView() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-5 mt-6">
      {/* Sol: iletişim bilgileri */}
      <div
        className="rounded-3xl p-6 fade-up"
        style={{
          animationDelay: "0.3s",
          background: "rgba(12,8,24,0.75)",
          border: "1px solid rgba(139,124,248,0.2)",
        }}
      >
        <h2 className="text-xl text-white font-light" style={{ letterSpacing: "0.12em" }}>
          İLETİŞİM BİLGİLERİMİZ
        </h2>
        <div className="mt-2" style={{ width: 34, height: 2, background: "#a78bfa" }} />
        <p className="text-gray-400 text-sm mt-4 leading-relaxed">
          DeepBlack ekibi olarak kurumunuzun dijital dönüşüm yolculuğunda yapay zekâ
          çözümlerimizle yanınızdayız.
        </p>

        <div className="flex flex-col gap-3 mt-5">
          {CONTACT_ITEMS.map(({ icon: Icon, label, value }, i) => (
            <div
              key={label}
              className="flex items-center gap-3 rounded-2xl p-3 fade-up"
              style={{
                animationDelay: `${0.4 + i * 0.12}s`,
                background: "rgba(18,14,32,0.7)",
                border: "1px solid rgba(139,124,248,0.18)",
              }}
            >
              <div
                className="flex items-center justify-center rounded-full shrink-0"
                style={{
                  width: 44,
                  height: 44,
                  border: "1px solid rgba(167,139,250,0.5)",
                  background: "rgba(139,124,248,0.08)",
                }}
              >
                <Icon size={18} color="#a78bfa" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs text-gray-400">{label}</div>
                <div className="text-sm mt-0.5 truncate" style={{ color: "#c4b5fd" }}>
                  {value}
                </div>
              </div>
              <CopyButton text={value} />
            </div>
          ))}
        </div>

        <div
          className="flex items-start gap-3 rounded-2xl p-4 mt-4 fade-up"
          style={{
            animationDelay: "0.8s",
            background: "rgba(18, 14, 32, 0)",
            border: "0px solid rgba(139,124,248,0.18)",
          }}
        >
          <div
            className="flex items-center justify-center rounded-full shrink-0"
            style={{
              width: 40,
              height: 40,
              border: "1px solid rgba(167,139,250,0.5)",
              background: "rgba(139,124,248,0.08)",
            }}
          >
            <Send size={16} color="#a78bfa" />
          </div>
          <p className="text-xs text-gray-300 leading-relaxed">
            Adres ile ilgili lokasyon bilgisi isterseniz, bu bilgiyi e-posta olarak
            gönderebilirim. E-posta adresinizi paylaşmanız yeterlidir.
          </p>
        </div>
      </div>

      {/* Sağ: harita + Farilya Plaza kartı */}
      <div className="flex flex-col gap-5">
        <div className="fade-up" style={{ animationDelay: "0.35s" }}>
          <ContactMap />
        </div>

        <div
          className="relative rounded-3xl overflow-hidden fade-up"
          style={{
            animationDelay: "0.5s",
            background: "rgba(12,8,24,0.85)",
            border: "1px solid rgba(139,124,248,0.25)",
            minHeight: 280,
          }}
        >
          {/* Farilya Plaza fotoğrafı — sağa yaslı, sola yumuşak geçiş */}
          <div className="absolute inset-y-0 right-0 w-full md:w-2/5" style={{ pointerEvents: "none" }}>
            <img
              src="/assets/farilya-.jpeg"
              alt="Farilya Plaza"
              className="w-full h-full object-cover"
              draggable="false"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to right, rgba(12,8,24,1) 0%, rgba(12,8,24,0.65) 30%, rgba(12,8,24,0.1) 65%, rgba(12,8,24,0.25) 100%), linear-gradient(to top, rgba(12,8,24,0.55) 0%, transparent 35%)",
              }}
            />
          </div>

          <div className="relative p-6 md:p-8 max-w-md">
            <h2 className="text-3xl md:text-4xl font-light text-white">Farilya Plaza</h2>
            <div className="flex items-start gap-2.5 mt-5 text-sm text-gray-200">
              <MapPin size={17} color="#a78bfa" className="shrink-0 mt-0.5" />
              <span>
                Farilya Plaza,
                <br />
                Çukurambar, Ankara
              </span>
            </div>
            <p className="text-gray-300 text-sm mt-5 leading-relaxed max-w-xs">
              DeepBlack, Farilya Plaza'da bulunan genel merkezinden kurumlara yapay zekâ
              çözümleri sunmaktadır.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Kart grid görünümü (sektörler, neden DeepBlack) ---------- */
function CardGrid({ items }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
      {items.map(({ icon: Icon, title, desc }, i) => (
        <div
          key={title}
          className="sector-card rounded-3xl p-6 fade-up"
          style={{ animationDelay: `${0.3 + i * 0.1}s` }}
        >
          <div className="flex items-center gap-3">
            <div
              className="sector-card-icon flex items-center justify-center rounded-xl shrink-0"
              style={{
                width: 46,
                height: 46,
                border: "1px solid rgba(167,139,250,0.5)",
                background: "rgba(139,124,248,0.1)",
              }}
            >
              <Icon size={21} color="#a78bfa" />
            </div>
            <h3 className="text-white text-base leading-snug">{title}</h3>
          </div>
          <p className="text-gray-400 text-sm mt-4 leading-relaxed">{desc}</p>
        </div>
      ))}
    </div>
  );
}

/* ---------- Asistan balonu: typing animasyonlu ---------- */
function AssistantBubble({ m }) {
  const full = (m.title ? m.title + "\n\n" : "") + m.text;
  const [count, setCount] = useState(0);
  const done = count >= full.length;

  useEffect(() => {
    setCount(0);
    let i = 0;
    const iv = setInterval(() => {
      i += 2;
      setCount(Math.min(i, full.length));
      if (i >= full.length) clearInterval(iv);
    }, 16);
    return () => clearInterval(iv);
  }, [full]);

  const shown = full.slice(0, count);
  const parts = shown.split("\n\n");
  const titlePart = m.title ? parts.shift() : null;

  return (
    <div
      className="rounded-2xl rounded-tl-md px-5 py-4 text-gray-200 text-sm md:text-base max-w-2xl"
      style={{
        background: "rgba(18,14,32,0.7)",
        border: "1px solid rgba(139,124,248,0.2)",
      }}
    >
      {titlePart && <div className="text-white font-semibold mb-3">{titlePart}</div>}
      {parts.map((p, j) => (
        <p key={j} className={j > 0 ? "mt-4 leading-relaxed" : "leading-relaxed"}>
          {p}
          {!done && j === parts.length - 1 && <span className="typing-caret" />}
        </p>
      ))}
      {!done && parts.length === 0 && <span className="typing-caret" />}
      {done && <span className="block text-[10px] text-gray-500 mt-2">{m.time}</span>}
    </div>
  );
}

/* ---------- Sohbet / sonuç görünümü ---------- */
function ChatView({ messages, query, setQuery, onSubmit, onHome, topic = "solutions" }) {
  const [selected, setSelected] = useState(0);
  const sol = SOLUTIONS[selected];
  const scrollRef = useRef(null);
  const followUps =
    topic === "contact"
      ? CONTACT_FOLLOW_UPS
      : topic === "sectors"
      ? SECTOR_FOLLOW_UPS
      : topic === "why"
      ? WHY_FOLLOW_UPS
      : topic === "generic"
      ? GENERIC_FOLLOW_UPS
      : FOLLOW_UPS;

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [topic]);

  return (
    <div className="relative flex flex-col h-screen" style={{ zIndex: 2 }}>
      {/* Üst bar */}
      <div className="flex items-center justify-between px-6 pt-4 shrink-0 fade-up">
        <Logo size="small" />
        <button
          onClick={onHome}
          className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm text-gray-200 transition-colors hover:text-white"
          style={{
            background: "rgba(18,14,32,0.6)",
            border: "1px solid rgba(139,124,248,0.25)",
          }}
        >
          <Home size={16} color="#a78bfa" />
          Ana sayfaya dön
        </button>
      </div>

      {/* Kaydırılabilir içerik */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 md:px-6 pb-4">
        <div className="max-w-7xl mx-auto">
          {/* İletişim görünümü */}
          {topic === "contact" ? (
            <ContactView />
          ) : topic === "sectors" ? (
            <CardGrid items={SECTOR_ITEMS} />
          ) : topic === "why" ? (
            <CardGrid items={WHY_ITEMS} />
          ) : topic === "generic" ? null : (
          <>
          {/* Çözümler: sol liste + sağ detay */}
          <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-5 mt-6">
            {/* Sol: çözüm kartları */}
            <div>
              <div className="text-white text-xs mb-3 fade-up" style={{ letterSpacing: "0.35em", animationDelay: "0.35s" }}>
                ÇÖZÜMLERİMİZ
              </div>
              <div className="flex flex-col gap-3">
                {SOLUTIONS.map((s, i) => {
                  const active = i === selected;
                  return (
                    <button
                      key={s.id}
                      onClick={() => setSelected(i)}
                      className="flex items-start gap-3 rounded-2xl p-3 text-left transition-all fade-up"
                      style={{
                        animationDelay: `${0.4 + i * 0.12}s`,
                        background: active ? "rgba(30,22,58,0.8)" : "rgba(14,10,26,0.7)",
                        border: active
                          ? "1px solid rgba(167,139,250,0.8)"
                          : "1px solid rgba(139,124,248,0.18)",
                        boxShadow: active ? "0 0 24px rgba(109,93,246,0.35)" : "none",
                      }}
                    >
                      <img
                        src={s.thumb}
                        alt=""
                        className="rounded-xl shrink-0 object-cover"
                        style={{ width: 74, height: 58, border: "1px solid rgba(139,124,248,0.25)" }}
                        draggable="false"
                      />
                      <div className="min-w-0">
                        <div className="text-sm text-white flex items-center gap-2">
                          {s.title}
                          {active && (
                            <span
                              className="inline-block rounded-full shrink-0"
                              style={{ width: 7, height: 7, background: "#a78bfa", boxShadow: "0 0 8px #a78bfa" }}
                            />
                          )}
                        </div>
                  
                      </div>
                    </button>
                  );
                })}
                <div
                  className="flex items-center gap-3 rounded-2xl p-3 fade-up"
                  style={{ background: "rgba(14, 10, 26, 0)", border: "1px solid rgba(139, 124, 248, 0)", animationDelay: "0.9s" }}
                >
                  <div
                    className="flex items-center justify-center rounded-full shrink-0"
                    style={{ width: 40, height: 40, border: "1px solid rgba(167,139,250,0.5)", background: "rgba(139,124,248,0.08)" }}
                  >
                    <GlowStar size={14} />
                  </div>
                  <div className="text-xs text-gray-300 leading-relaxed">
                    Tüm çözümlerimiz kurumunuzun ihtiyaçlarına göre özelleştirilebilir.
                  </div>
                
                </div>
              </div>
            </div>

            {/* Sağ: detay paneli — seçim değişince de yeniden animasyonlanır */}
            <div
              key={sol.id}
              className="rounded-3xl p-6 md:p-8 relative overflow-hidden fade-up"
              style={{
                animationDelay: "0.25s",
                background:
                  "radial-gradient(ellipse at 80% 20%, rgba(76,60,180,0.25) 0%, rgba(12,8,24,0.9) 55%), rgba(12,8,24,0.85)",
                border: "1px solid rgba(139,124,248,0.25)",
              }}
            >
              {/* Sağ taraf fotoğrafı — panele soldan yumuşak geçişle karışır */}
              <div className="absolute inset-y-0 right-0 w-3/5 hidden md:block" style={{ pointerEvents: "none" }}>
                <img src={sol.image} alt="" className="w-full h-full object-cover" draggable="false" />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to right, rgba(12,8,24,1) 0%, rgba(12,8,24,0.72) 35%, rgba(12,8,24,0.28) 70%, rgba(12,8,24,0.45) 100%), linear-gradient(to top, rgba(12,8,24,0.7) 0%, transparent 30%)",
                  }}
                />
              </div>

              <div className="relative grid grid-cols-1 xl:grid-cols-[1fr_220px] gap-6">
                <div>
                  <h2 className="text-3xl md:text-4xl font-light text-white">{sol.title}</h2>
                  <p className="text-gray-300 text-sm md:text-base mt-4 leading-relaxed max-w-2xl">
                    {sol.desc}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                    <div>
                      <div className="text-xs mb-4" style={{ color: "#a78bfa", letterSpacing: "0.25em" }}>
                        ÖNE ÇIKAN ÖZELLİKLER
                      </div>
                      <ul className="flex flex-col gap-3">
                        {sol.features.map((f) => (
                          <li key={f} className="flex items-center gap-2.5 text-sm text-gray-200">
                            <svg width="14" height="14" viewBox="0 0 20 20">
                              <path d="M10 1l2 6 6 3-6 3-2 6-2-6-6-3 6-3 2-6z" fill="#a78bfa" />
                            </svg>
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div className="text-xs mb-4" style={{ color: "#a78bfa", letterSpacing: "0.25em" }}>
                        SAĞLADIĞI FAYDALAR
                      </div>
                      <ul className="flex flex-col gap-3">
                        {sol.benefits.map((b) => (
                          <li key={b} className="flex items-center gap-2.5 text-sm text-gray-200">
                            <CheckCircle2 size={16} color="#a78bfa" className="shrink-0" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* İstatistik kartları */}
                <div className="flex flex-col gap-3">
                  {sol.stats.map((st) => (
                    <StatCard key={st.label} stat={st} />
                  ))}
                </div>
              </div>
            </div>
          </div>
          </>
          )}

          {/* Mesajlar — içerik kartlarının altında */}
          <div className="flex flex-col gap-3 mt-6">
            {messages.slice(-2).map((m, i) =>
              m.role === "user" ? (
                <div key={i} className="flex justify-end fade-up" style={{ animationDelay: `${0.1 + i * 0.15}s` }}>
                  <div
                    className="rounded-2xl rounded-tr-md px-5 py-3 text-gray-100 text-sm md:text-base"
                    style={{
                      background: "linear-gradient(135deg, rgba(76,60,180,0.85), rgba(48,36,110,0.85))",
                      border: "1px solid rgba(139,124,248,0.35)",
                    }}
                  >
                    {m.text}
                    <span className="flex items-center justify-end gap-1 text-[10px] text-gray-400 mt-1">
                      {m.time} <CheckCheck size={12} color="#a78bfa" />
                    </span>
                  </div>
                </div>
              ) : (
                <div key={i} className="flex items-start gap-3 fade-up" style={{ animationDelay: `${0.1 + i * 0.15}s` }}>
                  <div
                    className="flex items-center justify-center rounded-full shrink-0"
                    style={{
                      width: 42,
                      height: 42,
                      border: "1px solid rgba(167,139,250,0.5)",
                      background: "rgba(18,14,32,0.8)",
                    }}
                  >
                    <GlowStar size={16} />
                  </div>
                  <AssistantBubble m={m} />
                </div>
              )
            )}
          </div>

          {/* Öneri soruları */}
          <div className="mt-6 fade-up" style={{ animationDelay: "0.8s" }}>
            <div className="text-white text-xs mb-3" style={{ letterSpacing: "0.35em" }}>
              BUNLAR DA İLGİNİZİ ÇEKEBİLİR
            </div>
            <div className="flex flex-wrap gap-3">
              {followUps.map((q) => (
                <button
                  key={q}
                  onClick={() => setQuery(q)}
                  className="flex items-center gap-3 rounded-full px-5 py-3 text-sm text-gray-300 transition-all hover:text-white"
                  style={{ background: "rgba(18,14,32,0.6)", border: "1px solid rgba(139,124,248,0.22)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(167,139,250,0.6)")}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(139,124,248,0.22)")}
                >
                  {q}
                  <ArrowRight size={15} color="#a78bfa" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Alt: soru kutusu */}
      <div className="shrink-0 px-4 md:px-6 pb-5 pt-2 fade-up" style={{ animationDelay: "0.6s" }}>
        <div className="max-w-4xl mx-auto">
          <QuestionBar query={query} setQuery={setQuery} onSubmit={onSubmit} />
        </div>
      </div>
    </div>
  );
}

/* ---------- İçeriği ekran yüksekliğine otomatik ölçekle ---------- */
function useFitScale(ref) {
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setScale(Math.min(1, window.innerHeight / el.scrollHeight));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [ref]);
  return scale;
}

/* ---------- Ana sayfa ---------- */
export default function DeepBlackLanding() {
  const [query, setQuery] = useState("");
  const [view, setView] = useState("home"); // "home" | "chat"
  const [topic, setTopic] = useState("solutions"); // "solutions" | "contact"
  const [messages, setMessages] = useState([]);
  const contentRef = useRef(null);
  const scale = useFitScale(contentRef);

  const examples = [
    { icon: Box, text: "Çözümleriniz neler?" },
    { icon: BarChart3, text: "Hangi sektörlere hizmet veriyorsunuz?" },
    { icon: ShieldCheck, text: "Neden DeepBlack?" },
    { icon: Send, text: "İletişim bilgilerinizi paylaşır mısınız?" },
  ];

  const submit = () => {
    const q = query.trim();
    if (!q) return;
    const qLower = q.toLocaleLowerCase("tr");
    const isContact = /[iı]let[iı][şs][iı]m|ula[şs]|adres|e-?posta|ma[iı]l|telefon|nerede/.test(qLower);
    const isSectors = /sekt[öo]r|hangi alan|hizmet alan/.test(qLower);
    const isWhy = /neden|ni[çc][iı]n|niye/.test(qLower);
    const isSolutions = /[çc][öo]z[üu]m/.test(qLower);
    const isGeneric = !isContact && !isSectors && !isWhy && !isSolutions;
    const answer = isContact
      ? CONTACT_ANSWER
      : isSectors
      ? SECTORS_ANSWER
      : isWhy
      ? WHY_ANSWER
      : isSolutions
      ? SOLUTIONS_ANSWER
      : GENERIC_ANSWER;
    setTopic(
      isContact ? "contact" : isSectors ? "sectors" : isWhy ? "why" : isGeneric ? "generic" : "solutions"
    );
    setMessages((prev) => [
      ...prev,
      { role: "user", text: q, time: now() },
      { role: "assistant", text: answer, title: isGeneric ? GENERIC_TITLE : undefined, time: now() },
    ]);
    setQuery("");
    setView("chat");
  };

  const goHome = () => {
    setMessages([]);
    setQuery("");
    setTopic("solutions");
    setView("home");
  };

  return (
    <div className="relative min-h-screen overflow-hidden" style={{ background: "#04030a" }}>
      <style>{`
        @keyframes starPulse { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }
        @keyframes floatDown { 0%,100% { transform: translateY(0); opacity: .9; } 50% { transform: translateY(8px); opacity: .5; } }
        @keyframes sparkle { 0%,100% { opacity: 0; transform: scale(0.3) rotate(0deg); } 50% { opacity: 1; transform: scale(1) rotate(45deg); } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        .fade-up { animation: fadeUp 1s ease both; }
        .sector-card {
          background: rgba(12,8,24,0.75);
          border: 1px solid rgba(139,124,248,0.2);
          transition: border-color .35s ease, box-shadow .35s ease, transform .35s ease, background .35s ease;
        }
        .sector-card:hover {
          border-color: rgba(167,139,250,0.8);
          background: rgba(24,17,46,0.85);
          box-shadow: 0 0 30px rgba(109,93,246,0.45), 0 0 60px rgba(109,93,246,0.18), inset 0 0 26px rgba(139,124,248,0.12);
          transform: translateY(-3px);
        }
        .sector-card:hover .sector-card-icon {
          box-shadow: 0 0 18px rgba(167,139,250,0.55), inset 0 0 12px rgba(167,139,250,0.2);
        }
        .sector-card-icon { transition: box-shadow .35s ease; }
        @keyframes caretBlink { 50% { opacity: 0; } }
        .typing-caret {
          display: inline-block;
          width: 8px;
          height: 14px;
          margin-left: 3px;
          vertical-align: -2px;
          border-radius: 2px;
          background: #a78bfa;
          box-shadow: 0 0 8px rgba(167,139,250,0.8);
          animation: caretBlink 0.8s steps(1) infinite;
        }
      `}</style>

      <SpaceVideo />

      {view === "chat" ? (
        <ChatView
          messages={messages}
          query={query}
          setQuery={setQuery}
          onSubmit={submit}
          onHome={goHome}
          topic={topic}
        />
      ) : (
        /* İçerik — ekran yüksekliğine sığmazsa otomatik küçülür */
        <div className="relative" style={{ zIndex: 2, height: "100vh", overflow: "hidden" }}>
          <div
            ref={contentRef}
            className="flex flex-col items-center px-4 pt-6 pb-4 min-h-screen"
            style={{ transform: `scale(${scale})`, transformOrigin: "top center" }}
          >
            <div className="fade-up">
              <Logo />
            </div>

            {/* Başlık */}
            <div className="text-center mt-8 fade-up" style={{ animationDelay: "0.2s" }}>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-light leading-snug text-gray-100">
                Yapay zekâ destekli çözümlerle
                <br />
                <span style={{ color: "#a78bfa" }}>geleceği birlikte şekillendiriyoruz.</span>
              </h1>
              <p className="text-gray-400 text-sm md:text-base mt-5 max-w-2xl mx-auto leading-relaxed">
                DeepBlack, kurumların dijital dönüşüm yolculuğunda güvenilir bir yol arkadaşıdır.
                <br className="hidden md:block" />
                Merak ettiklerinizi sorun, size en doğru bilgiyi anında sunalım.
              </p>
            </div>

            {/* Ayraç + çağrı */}
            <div className="flex flex-col items-center mt-6 fade-up" style={{ animationDelay: "0.4s" }}>
              <GlowStar size={20} />
              <p className="text-center mt-3 text-sm md:text-base" style={{ color: "#c4b5fd" }}>
                Klasik bir web deneyiminin dışında
                <br />
                <span className="text-white">kendi öğrenmek istediklerinizi sorun.</span>
              </p>
              <ChevronDown
                className="mt-3"
                size={24}
                color="#c4b5fd"
                style={{
                  animation: "floatDown 2s ease-in-out infinite",
                  filter:
                    "drop-shadow(0 0 5px rgba(196,181,253,1)) drop-shadow(0 0 14px rgba(167,139,250,0.8))",
                }}
              />
            </div>

            {/* Soru kutusu — alta sabit; üstte boşluk kalır */}
            <div className="w-full max-w-3xl mt-auto pt-10 fade-up" style={{ animationDelay: "0.5s" }}>
              <QuestionBar query={query} setQuery={setQuery} onSubmit={submit} />
            </div>

            {/* Örnek sorular */}
            <div className="mt-6 fade-up" style={{ animationDelay: "0.8s" }}>
              <div className="text-center text-gray-500 text-xs mb-3" style={{ letterSpacing: "0.35em" }}>
                ÖRNEK SORULAR
              </div>
              <div className="flex flex-nowrap justify-center gap-3">
                {examples.map(({ icon: Icon, text }) => (
                  <button
                    key={text}
                    onClick={() => setQuery(text)}
                    className="flex items-center gap-2 rounded-full px-5 py-2.5 text-sm text-gray-300 transition-all hover:text-white whitespace-nowrap shrink-0"
                    style={{ background: "rgba(18,14,32,0.6)", border: "1px solid rgba(139,124,248,0.22)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(167,139,250,0.6)")}
                    onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(139,124,248,0.22)")}
                  >
                    <Icon size={16} color="#a78bfa" />
                    {text}
                  </button>
                ))}
              </div>
            </div>

            {/* Keşfet */}
            <div className="flex flex-col items-center mt-6 gap-2 fade-up" style={{ animationDelay: "1s" }}>
              <div style={{ width: 1, height: 20, background: "linear-gradient(to bottom, transparent, #8b7cf8)" }} />
              <div className="text-gray-400 text-xs" style={{ letterSpacing: "0.5em" }}>
                KEŞFET
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
