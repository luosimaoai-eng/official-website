import React, { useState } from 'react';
import { 
  Hexagon, 
  Menu, 
  X, 
  Cpu, 
  Globe, 
  Database, 
  Search, 
  Compass, 
  ShieldCheck, 
  Briefcase, 
  Factory, 
  Scale, 
  GraduationCap, 
  Mail, 
  Phone, 
  QrCode, 
  Send, 
  CheckCircle2, 
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { Crosshair } from './components/Crosshair';
import { LiquidGlassButton } from './components/LiquidGlassButton';
import { MetallicLogoPlaceholder } from './components/MetallicLogoPlaceholder';
import { MethodLock } from './components/MethodLock';
import lineQr from './assets/line-qr.png';
export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    serviceType: 'AI 導入與自動化整合',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setFormSubmitting(true);

  try {
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      throw new Error('缺少 Web3Forms Access Key');
    }

    const payload = {
      access_key: accessKey,
      subject: '螺絲帽先生｜新的整合諮詢需求',
      from_name: '螺絲帽先生官網表單',
      name: formData.name,
      company: formData.company,
      phone: formData.phone,
      email: formData.email,
      service_type: formData.serviceType,
      message: formData.message,
    };

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (!result.success) {
      throw new Error(result.message || '表單送出失敗');
    }

    setFormSubmitted(true);
    setFormData({
      name: '',
      company: '',
      phone: '',
      email: '',
      serviceType: 'AI 導入與自動化整合',
      message: '',
    });
  } catch (error) {
    console.error('Web3Forms submit error:', error);
    alert('表單送出失敗，請稍後再試，或直接來信 zxunimedia@gmail.com。');
  } finally {
    setFormSubmitting(false);
  }
};

  const serviceModules = [
    {
      num: '01',
      title: 'AI 導入與自動化整合',
      icon: <Cpu size={26} />,
      desc: '協助企業把 AI 工具導入日常工作，降低重複作業，提高內容、客服、行政與管理效率。',
      tags: [
        'AI 導入顧問', 'AI 工具應用規劃', 'AI 自動化流程設計', 
        'AI 文件生成流程', 'AI 客服 / 自動回覆流程', 'AI 工作流程優化', 
        'AI 短影音製作', 'AI 數位人應用', '企業內部 AI 應用教學'
      ]
    },
    {
      num: '02',
      title: '網站與數位門面建置',
      icon: <Globe size={26} />,
      desc: '協助企業建立專業可信任的線上門面，讓客戶看得懂、願意詢問，也能配合廣告與搜尋曝光。',
      tags: [
        'WordPress 網站', '客製化網站', '品牌形象官網', '一頁式網站', 
        '廣告落地頁', '活動頁 / 銷售頁', '顧問型個人品牌網站', 
        '診所 / 律師 / 協會 / 教育產業網站', '網站 UX/UI 規劃', '網站文案架構規劃'
      ]
    },
    {
      num: '03',
      title: '企業系統與流程管理',
      icon: <Database size={26} />,
      desc: '把原本散在 Excel、LINE、紙本與人腦裡的資料，整理成可以查詢、管理、追蹤與交接的系統。',
      tags: [
        'Ragic 系統規劃', '企業管理系統', '進銷存系統', '客戶管理 CRM', 
        '表單流程系統', '報名 / 課程 / 會員管理', '協會專案管理系統', 
        '內部資料庫建置', '權限與流程設計', '報表與資料彙整'
      ]
    },
    {
      num: '04',
      title: '搜尋曝光與數位廣告代操',
      icon: <Search size={26} />,
      desc: '協助企業在 Google、社群與 AI 搜尋中被看見，並透過廣告與搜尋優化帶來詢問與轉換。',
      tags: [
        'Google Ads 代操', 'Meta / Facebook 廣告代操', 'Instagram 廣告代操', 
        'YouTube 廣告規劃', '各平台廣告代操', '廣告企劃', '廣告素材方向規劃', 
        '廣告落地頁規劃', '廣告成效追蹤與優化', 'Google 商家優化', 
        'Google 商家驗證協助', 'G2 驗證協助', 'SEO 搜尋優化', 
        'GEO 生成式搜尋優化', 'AI 搜尋曝光規劃'
      ]
    },
    {
      num: '05',
      title: '品牌策略與內容企劃',
      icon: <Compass size={26} />,
      desc: '協助企業釐清品牌定位、服務價值與對外溝通方式，讓客戶知道你是誰、做什麼、為什麼值得信任。',
      tags: [
        '品牌顧問', '品牌定位', '品牌故事', '企劃書撰寫', '提案簡報規劃', 
        '廣告企劃', '主視覺設計', '社群營運', '社群內容規劃', 
        '品牌人設規劃', '個人品牌包裝', '企業形象文案', '服務頁文案', '案例包裝'
      ]
    },
    {
      num: '06',
      title: '聲譽管理與公關危機處理',
      icon: <ShieldCheck size={26} />,
      desc: '協助企業或個人面對搜尋負面、形象混亂、公眾誤解或品牌信任受損問題，重新建立可信任的對外形象。',
      tags: [
        '聲譽人設重建', '緊急公關處理', '網路負面資訊應對', '搜尋聲譽規劃', 
        '品牌形象修復', '個人形象重建', '維基百科條目協助', '維基百科內容整理', 
        '公開資料盤點', '媒體資料整理', '對外聲明 / FAQ / 回應稿規劃', 
        'Google 搜尋結果優化', '長期聲譽經營策略'
      ]
    }
  ];

  const targetAudiences = [
    {
      title: '中小企業主',
      icon: <Briefcase size={24} />,
      pain: '團隊人手有限，業務行銷與系統散落各處，老闆獨自承擔營運心力。',
      solution: '螺絲帽先生協助一站式串聯 AI 自動化與官網門面，把瑣碎行政與行銷轉化為自動運轉系統。'
    },
    {
      title: '傳統產業',
      icon: <Factory size={24} />,
      pain: '依賴紙本或 Excel，老員工經驗難交接，二代接班數位化常卡在系統難用。',
      solution: '透過客製化 Ragic 流程與進銷存/CRM導入，不破壞既有習慣，平滑升級數位營運。'
    },
    {
      title: '診所 / 律師 / 顧問',
      icon: <Scale size={24} />,
      pain: '具備極高專業度，但線上信任門面與搜尋曝光不足，或面臨網路負評干擾。',
      solution: '打造 Apple 等級精品官網，搭配 Google 商家驗證、SEO/GEO 佈局與專業聲譽公關修復。'
    },
    {
      title: '教育產業 / 協會組織',
      icon: <GraduationCap size={24} />,
      pain: '報名表單繁雜、課程與會員資料散落在群組對話，工作人員重複核對耗時。',
      solution: '建置自動化報名流程與會員專案管理資料庫，讓學員報名繳費與資料追蹤完全清晰。'
    }
  ];

  const workflowSteps = [
    {
      step: '1',
      title: '初步諮詢',
      desc: '了解企業現況、商業目標與目前面臨的流程卡點。'
    },
    {
      step: '2',
      title: '問題盤點',
      desc: '判斷是網站問題、曝光問題、流程問題、系統問題、內容問題，還是聲譽問題。'
    },
    {
      step: '3',
      title: '工具選型',
      desc: '不盲目追新，選擇最適合企業現況的 AI、網站、系統、廣告或內容工具。'
    },
    {
      step: '4',
      title: '整合執行',
      desc: '規劃流程、建立架構、導入工具、完成解決方案初步落地與串接。'
    },
    {
      step: '5',
      title: '優化與維護',
      desc: '根據團隊實際日常使用狀況與成效數據，持續陪伴調整與迭代優化。'
    }
  ];
const portfolioItems = [
  {
    num: '01',
    title: '添福診所',
    type: 'Google 商家 / 診所數位門面',
    desc: '協助診所建立線上搜尋入口與在地信任節點，讓潛在客戶能快速取得地圖、聯絡與診所資訊。',
    tags: ['Google 商家', '診所曝光', '在地搜尋'],
    url: 'https://share.google/lUYcG5EFQs1ZC2A0K',
  },
  {
    num: '02',
    title: '達創科技 AI',
    type: 'AI 品牌官網 / Demo 展示',
    desc: '建立 AI 整合品牌官網，整合 6 組不同風格 Demo，用於展示 AI 導入、企業系統、網站設計與自動化能力。',
    tags: ['AI 官網', 'Demo 展示', '企業系統'],
    url: 'http://www.dachuang-ai.com',
  },
  {
    num: '03',
    title: '房多多',
    type: '房地產顧問品牌官網',
    desc: '協助房地產顧問品牌建立專業官網，整合服務項目、品牌理念、媒體報導、徵才與聯絡入口。',
    tags: ['房地產官網', '品牌顧問', '媒體整合'],
    url: 'http://xinfdd.com',
  },
  {
    num: '04',
    title: '李孟居科技官網',
    type: '個人品牌官網 / SEO/GEO',
    desc: '協助建立科技與國防產業顧問型個人官網，聚焦產業定位、內容架構、SEO/GEO 與個人品牌信任建置。',
    tags: ['個人品牌', '科技顧問', 'SEO/GEO'],
    url: 'https://lmjdefense.com',

  },
  {
  num: '05',
  title:'薪立資產公司',
  type: '融資租賃 / 借貸媒合服務網站',
  desc: '協助融資租賃服務品牌建立線上服務入口，整合借錢需求、放款服務、申請流程與案件資訊呈現，強化品牌信任與詢問轉換。',
  tags: ['真實案例', '融資租賃', '服務網站'],
  url: 'https://www.shinlibank.com/',
},
  {
    num: '06',
    title:'中高端品牌形象頁',
    type: '品牌形象網站 Demo',
    desc: '以高質感品牌視覺、內容區塊與行動版體驗為主，展示品牌形象頁與服務型網站的視覺包裝能力。',
    tags: ['品牌形象', '形象頁', 'Demo 展示'],
    url: 'https://kgnlkvx8amqz.space.minimax.io',
  },
  {
    num: '07',
    title:'Futuristic Mobile App UI',
    type: '未來感 App 介面 Demo',
    desc: '以科技感、行動介面與互動式視覺為主，展示 AI 工具、App 服務或活動頁的前端視覺可能性。',
    tags: ['App UI', '科技感', 'Demo 展示'],
    url: 'https://hlhz25qzw6ik.space.minimax.io',
  },
    {
    num: '08',
    title: '抽獎 App Demo',
    type: '活動互動頁 Demo',
    desc: '展示抽獎活動、互動頁與行銷活動入口的版型，可用於品牌活動、名單收集與短期行銷 campaign。',
    tags: ['抽獎活動', '互動頁', '行銷活動'],
    url: 'https://hbwgdgm6ie8p.space.minimax.io',
  },
    {
    num: '09',
    title: '富山檀香',
    type: '中式禪意品牌網站 Demo',
    desc: '以東方香道、品牌故事與高質感產品展示為主，呈現適合香品、茶品、生活風格品牌的形象網站設計。',
    tags: ['品牌形象', '禪意風格', '產品展示'],
    url: 'https://s5x39hxpznmk.space.minimax.io',
  },
  {
    num: '10',
    title: '雪峰度假村',
    type: '預約租賃 / 分潤系統 Demo',
    desc: '展示度假村訂房、住宿選擇、課程、攝影、裝備出租與分潤系統入口，適合旅宿、活動與租賃型服務平台。',
    tags: ['預約系統', '租賃系統', '分潤平台'],
    url: 'https://uv3oi3ws8jxl.space.minimax.io',
  },
];
  const marqueeTags = [
    'AI 導入', 'AI 自動化', '企業系統', 'Ragic', 'WordPress', '客製網站', 
    '一頁式網站', '落地頁', 'SEO/GEO', 'Google 商家', 'Google Ads', 
    '各平台廣告代操', '社群營運', '企劃書撰寫', '廣告企劃', '主視覺設計', 
    'AI 短影音', 'AI 數位人', '品牌顧問', '聲譽人設重建', '緊急公關處理', 
    '維基百科協助', 'G2 驗證協助'
  ];

  return (
    <div className="site-wrapper" id="top">
      {/* React Bits GSAP Crosshair (Desktop Only) */}
      <Crosshair color="rgba(198, 167, 94, 0.45)" />

      {/* HEADER */}
      <header className="site-header">
        <a href="#top" className="header-brand">
          <div className="brand-icon-box">
            <Hexagon size={26} strokeWidth={2.5} />
          </div>
          <div className="brand-text-group">
            <span className="brand-title">螺絲帽先生</span>
            <span className="brand-subtitle">AI 跨媒體整合顧問</span>
          </div>
        </a>

        <nav className="nav-menu">
          <a href="#positioning" className="nav-link">品牌定位</a>
          <a href="#services" className="nav-link">整合服務</a>
          <a href="#audience" className="nav-link">適用企業</a>
          <a href="#workflow" className="nav-link">顧問流程</a>
          <a href="#portfolio" className="nav-link">作品案例</a>
          <a href="#story" className="nav-link">品牌故事</a>
          <LiquidGlassButton variant="primary" href="#contact" style={{ padding: '10px 24px', fontSize: '0.9rem' }}>
            預約諮詢
          </LiquidGlassButton>
        </nav>

        <button 
          className="mobile-toggle" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Mobile Menu"
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </header>

      {/* MOBILE NAV DRAWER */}
      {mobileMenuOpen && (
        <div className="mobile-nav-drawer">
          <a href="#positioning" className="nav-link" onClick={() => setMobileMenuOpen(false)}>品牌定位</a>
          <a href="#services" className="nav-link" onClick={() => setMobileMenuOpen(false)}>六大整合服務</a>
          <a href="#audience" className="nav-link" onClick={() => setMobileMenuOpen(false)}>適合哪些企業</a>
          <a href="#workflow" className="nav-link" onClick={() => setMobileMenuOpen(false)}>顧問工作方式</a>
          <a href="#portfolio" className="nav-link" onClick={() => setMobileMenuOpen(false)}>作品案例</a>
          <a href="#story" className="nav-link" onClick={() => setMobileMenuOpen(false)}>品牌故事</a>
          <LiquidGlassButton variant="primary" href="#contact" onClick={() => setMobileMenuOpen(false)}>
            立即預約諮詢
          </LiquidGlassButton>
        </div>
      )}

      {/* FIRST SECTION: HERO */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <Hexagon size={16} fill="#C6A75E" />
            <span>螺絲帽先生｜AI 跨媒體整合顧問</span>
          </div>

          <h1 className="hero-title">
            <span style={{ display: 'block', wordBreak: 'keep-all' }}>把 AI、網站、系統</span>
            <span style={{ display: 'block', wordBreak: 'keep-all' }}>與行銷工具，</span>
            <span style={{ display: 'block', wordBreak: 'keep-all' }}>
              鎖成企業<span className="hero-title-highlight">真正能用</span>的解決方案。
            </span>
          </h1>

          <p className="hero-desc">
            我們協助中小企業導入 AI、自動化流程、企業管理系統、品牌官網、SEO/GEO、Google 商家、數位廣告、社群內容與聲譽管理，讓分散的工具變成可執行、可管理、可成長的營運系統。
          </p>

          <div className="hero-actions">
            <LiquidGlassButton variant="primary" href="#contact">
              <span>預約整合諮詢</span>
              <ArrowRight size={18} />
            </LiquidGlassButton>
            <LiquidGlassButton variant="secondary" href="#services">
              <span>查看服務項目</span>
            </LiquidGlassButton>
          </div>
        </div>

        <div className="hero-visual">
          <MetallicLogoPlaceholder />
        </div>
      </section>

      {/* SECOND SECTION: BRAND POSITIONING */}
      <section className="positioning-section" id="positioning">
        <div className="section-container">
          <div className="section-header-centered">
            <span className="section-eyebrow">Brand Positioning</span>
            <h2 className="section-title">不是多做一個工具，而是把工具變成系統。</h2>
            <p className="section-subtitle">
              螺絲帽先生不是傳統廣告公司，也不是單一技術服務商。我們的角色是協助企業判斷問題、選擇工具、規劃流程、整合執行，讓 AI、網站、系統、廣告、搜尋與內容真正進入日常營運。
            </p>
          </div>

          <div className="positioning-grid">
  <div className="positioning-left">
    <div className="philosophy-card">
      <div className="philosophy-quote">
        我們不是單點外包，
        <span>而是企業數位</span>
        <span>整合顧問。</span>
      </div>
      <p className="philosophy-text">
        螺絲帽先生協助企業釐清問題、選擇工具、規劃流程，並整合 AI、自動化、網站、系統、廣告、SEO/GEO、社群內容與聲譽管理，讓分散的服務真正變成可執行、可管理、可成長的營運系統。
      </p>
    </div>

    <div className="claim-box">
      <p className="claim-title">
        核心主張：企業不缺工具，缺的是能判斷方向、整合資源、推動落地的人。
      </p>
    </div>

    <div className="position-mini-card">
      <h3>我們的價值</h3>
      <p>
        不是單純交付一個網站、一支廣告或一套工具，而是協助企業把分散的資源整理成能被執行、追蹤與持續優化的營運系統。
      </p>
    </div>
  </div>

            <div className="positioning-right">
  <div className="point-card">
    <div className="point-num">POINT 01</div>
    <h3 className="point-title">診斷問題</h3>
    <p className="point-desc">
      從企業現況、流程卡點、曝光成效與管理需求開始，不急著推薦工具，先判斷真正要解決的問題。
    </p>
  </div>

  <div className="point-card">
    <div className="point-num">POINT 02</div>
    <h3 className="point-title">規劃解法</h3>
    <p className="point-desc">
      根據預算、產業、團隊能力與營運目標，選擇適合的 AI、網站、系統、廣告與內容工具。
    </p>
  </div>

  <div className="point-card">
    <div className="point-num">POINT 03</div>
    <h3 className="point-title">整合落地</h3>
    <p className="point-desc">
      把分散的工具、資料、流程與行銷管道串接起來，形成企業能實際使用的解決方案。
    </p>
  </div>
</div>
          </div>
        </div>
      </section>

      {/* THIRD SECTION: SIX SERVICE MODULES */}
      <section className="section-container" id="services" style={{ padding: '140px 40px' }}>
        <div className="section-header-centered">
          <span className="section-eyebrow">Six Service Modules</span>
          <h2 className="section-title">六大整合服務，協助企業從工具使用走向系統化營運。</h2>
          <p className="section-subtitle">
            每一個模組皆可獨立建置，也能深度跨媒體串聯。我們不只交件，更確保您的團隊能完全掌握。
          </p>
        </div>

        <div className="services-grid">
  {serviceModules.map((srv) => (
    <div key={srv.num} className="service-glow-wrap">
      <div className="service-glow-bg"></div>

      <div className="glass-card">
        <div>
          <div className="service-card-top">
            <span className="service-num">{srv.num}</span>
            <div className="service-icon">{srv.icon}</div>
          </div>

          <h3 className="service-title">{srv.title}</h3>
          <p className="service-desc">{srv.desc}</p>
        </div>

        <div className="service-tags">
          {srv.tags.map((tag) => (
            <span key={tag} className="service-tag">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  ))}
</div>
      </section>

      {/* FOURTH SECTION: TARGET AUDIENCE */}
      <section className="positioning-section" id="audience">
        <div className="section-container">
          <div className="section-header-centered">
            <span className="section-eyebrow">Target Audience</span>
            <h2 className="section-title">適合正在從傳統營運走向 AI 整合的企業。</h2>
            <p className="section-subtitle">
              無論您是正面臨轉型陣痛期的傳統產業，還是急需線上信任口碑的專業個人品牌。
            </p>
          </div>

          <div className="audience-grid">
            {targetAudiences.map((aud, i) => (
              <div key={i} className="audience-orbit-card">
  <span className="audience-orbit-dot"></span>
  <span className="audience-orbit-ray"></span>
  <span className="audience-orbit-line audience-orbit-line-top"></span>
  <span className="audience-orbit-line audience-orbit-line-bottom"></span>
  <span className="audience-orbit-line audience-orbit-line-left"></span>
  <span className="audience-orbit-line audience-orbit-line-right"></span>

  <div className="audience-card">
    <div className="audience-icon">{aud.icon}</div>
    <h3 className="audience-title">{aud.title}</h3>
    <div className="audience-pain">
      <strong>痛點：</strong>{aud.pain}
    </div>
    <p className="audience-solution">
      <strong>解法：</strong>{aud.solution}
    </p>
  </div>
</div>
            ))}
          </div>
        </div>
      </section>

      {/* FIFTH SECTION: WORKING METHODOLOGY */}
      <section className="workflow-section" id="workflow">
        <div className="section-container">
          <div className="section-header-centered">
            <span className="section-eyebrow">Methodology</span>
            <h2 className="section-title">不是直接開工，而是先判斷問題。</h2>
            <p className="section-subtitle">
              嚴謹的顧問式導入流程，先幫您節省不必要的試錯預算，再精準發力。
            </p>
          </div>
<MethodLock values={[3, 7, 9]} />
          <div className="workflow-container">
            {workflowSteps.map((step) => (
              <div key={step.step} className="workflow-step">
                <div className="step-circle">{step.step}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
{/* SIXTH SECTION: SELECTED WORKS */}
<section id="portfolio" className="portfolio-section section-container">
  <div className="section-header-centered">
    <span className="section-eyebrow">SELECTED WORKS</span>
    <h2 className="section-title">真實網站作品與整合案例</h2>
    <p className="section-subtitle">
      以下為已實際完成並上線的網站與數位整合案例，涵蓋診所、AI 品牌、房地產顧問與科技個人品牌。
    </p>
  </div>

  <div className="portfolio-grid">
    {portfolioItems.map((item) => (
      <article key={item.num} className="portfolio-flip-card">
        <div className="portfolio-flip-inner">
          <div className="portfolio-face portfolio-back">
            <div className="portfolio-back-content">
              <span className="portfolio-num">{item.num}</span>
              <h3>{item.title}</h3>
              <p>{item.type}</p>

              <div className="portfolio-tags">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="portfolio-face portfolio-front">
            <div className="portfolio-front-content">
              <span className="portfolio-badge">CASE STUDY</span>

              <div className="portfolio-description">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="portfolio-link"
                >
                  查看網站 →
                </a>
              </div>
            </div>
          </div>
        </div>
      </article>
    ))}
  </div>
</section>
      {/* SIXTH SECTION: STREAMLINED TAG WALL */}
      <section className="tagwall-section">
        <div className="section-header-centered" style={{ marginBottom: '30px' }}>
          <span className="section-eyebrow">Full Integration Capabilities</span>
          <h2 className="section-title" style={{ fontSize: '2rem' }}>跨媒體整合技術與服務標籤牆</h2>
        </div>

        <div className="marquee-container">
          <div className="marquee-track">
            {marqueeTags.concat(marqueeTags).map((tag, i) => (
              <div key={i} className="wall-tag">
                <span># {tag}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEVENTH SECTION: BRAND STORY */}
      <section className="section-container" id="story" style={{ padding: '40px 20px' }}>
        <div className="story-section">
          <div className="story-content">
            <span className="section-eyebrow">Brand Philosophy</span>
            <h2 className="story-title">
  企業不缺工具，<br />
  缺的是能把工具鎖在一起的人。
</h2>

            <p className="story-paragraph">
  在 AI 工具快速增加的時代，企業主面對的問題不是沒有選擇，而是選擇太多。
</p>

<p className="story-paragraph">
  網站、廣告、SEO、社群、自動化、管理系統、AI 內容、數位人、Google 商家，每一項看起來都有用，但真正困難的是：誰來判斷該用什麼？誰來把它們接起來？誰來讓團隊真的用得起來？
</p>

            <div className="story-highlight-block">
  螺絲帽先生不是單點服務供應商，而是讓工具、流程與內容真正鎖在一起的整合顧問。
</div>

            <p className="story-paragraph story-final">
  我們相信，好的數位轉型不是追逐最新技術，而是讓企業能用、會用、持續用。
</p>
          </div>
        </div>
      </section>

      {/* EIGHTH SECTION: CTA & CONTACT FORM */}
      <section className="contact-section" id="contact">
        <div className="contact-grid">
          {/* Left info panel */}
          <div className="contact-info-panel">
            <div>
              <span className="section-eyebrow">Start Conversation</span>
              <h2 className="contact-info-title">不知道該先做網站、廣告、AI，還是系統？</h2>
              <p className="contact-info-sub" style={{ marginTop: '16px' }}>
                先不用急著決定工具。讓我們先一起判斷你真正要解決的是曝光、流程、管理、內容，還是信任問題。
              </p>
            </div>

            <div className="contact-methods">
              <a href="mailto:zxunimedia@gmail.com" className="contact-method-item">
                <div className="method-icon"><Mail size={22} /></div>
                <div className="method-details">
                  <span className="method-label">表單與諮詢 Email信箱</span>
                  <span className="method-val">zxunimedia@gmail.com</span>
                </div>
              </a>

              <a href="tel:0976110510" className="contact-method-item">
                <div className="method-icon"><Phone size={22} /></div>
                <div className="method-details">
                  <span className="method-label">整合諮詢專線</span>
                  <span className="method-val">0976-110-510</span>
                </div>
              </a>
<div className="contact-method-item" style={{ cursor: 'pointer' }} onClick={() => setQrModalOpen(true)}>
  <div className="method-icon"><QrCode size={22} /></div>
  <div className="method-details">
    <span className="method-label">LINE ID</span>
    <span className="method-val">Baroness59420</span>
  </div>
</div>
              <div className="contact-method-item" style={{ cursor: 'pointer' }} onClick={() => setQrModalOpen(true)}>
                <div className="method-icon"><QrCode size={22} /></div>
                <div className="method-details">
                  <span className="method-label">LINE 一對一諮詢</span>
<span className="method-val" style={{ color: '#C6A75E' }}>開啟 QR Code 加入諮詢</span>
                </div>
              </div>
            </div>

            <button className="qr-toggle-btn" onClick={() => setQrModalOpen(true)}>
              <QrCode size={18} />
              <span>開啟 LINE 諮詢 QR Code</span>
            </button>
          </div>

          {/* Right form panel */}
          <div className="contact-form-panel">
            <h3 className="form-title">預約整合諮詢表單</h3>

            {formSubmitted ? (
              <div className="form-success-alert">
                <CheckCircle2 size={48} color="#4CAF50" style={{ margin: '0 auto 16px' }} />
                <p style={{ fontSize: '1.3rem', color: '#FFFFFF', marginBottom: '8px' }}>需求表單已成功送出！</p>
                <p style={{ color: '#E8DCC8', fontSize: '0.95rem' }}>
                  螺絲帽先生團隊將於 24 小時內與您聯繫，盤點您的核心問題。
                </p>
                <LiquidGlassButton 
                  variant="secondary" 
                  onClick={() => setFormSubmitted(false)}
                  style={{ marginTop: '24px', padding: '10px 24px', fontSize: '0.9rem' }}
                >
                  填寫新需求
                </LiquidGlassButton>
              </div>
            ) : (
              <form className="consult-form" onSubmit={handleFormSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">姓名<span>*</span></label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      placeholder="您的姓名或稱呼" 
                      className="form-input"
                      value={formData.name}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">公司 / 單位<span>*</span></label>
                    <input 
                      type="text" 
                      name="company"
                      required
                      placeholder="企業名稱或品牌名稱" 
                      className="form-input"
                      value={formData.company}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">聯絡電話<span>*</span></label>
                    <input 
                      type="tel" 
                      name="phone"
                      required
                      placeholder="09xx-xxx-xxx 或室內電話" 
                      className="form-input"
                      value={formData.phone}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Email 信箱<span>*</span></label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      placeholder="name@company.com" 
                      className="form-input"
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">需求類型<span>*</span></label>
                  <select 
                    name="serviceType" 
                    className="form-select"
                    value={formData.serviceType}
                    onChange={handleInputChange}
                  >
                    <option value="AI 導入與自動化整合">01｜AI 導入與自動化整合</option>
                    <option value="網站與數位門面建置">02｜網站與數位門面建置</option>
                    <option value="企業系統與流程管理">03｜企業系統與流程管理</option>
                    <option value="搜尋曝光與數位廣告代操">04｜搜尋曝光與數位廣告代操</option>
                    <option value="品牌策略與內容企劃">05｜品牌策略與內容企劃</option>
                    <option value="聲譽管理與公關危機處理">06｜聲譽管理與公關危機處理</option>
                    <option value="綜合判斷與整合諮詢">綜合判斷與整合諮詢（不知從何開始）</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">需求說明與目前卡點</label>
                  <textarea 
                    name="message"
                    placeholder="請簡述您目前遇到的是曝光、系統流程、網站門面還是網路聲譽問題..."
                    className="form-textarea"
                    value={formData.message}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-submit-row">
                  <LiquidGlassButton 
                    variant="primary" 
                    type="submit" 
                    style={{ width: '100%', padding: '16px' }}
                    disabled={formSubmitting}
                  >
                    <Send size={18} />
                    <span>{formSubmitting ? '表單送出中...' : '確認發送諮詢需求'}</span>
                  </LiquidGlassButton>
                  <p style={{ fontSize: '0.8rem', color: '#8F8A80', textAlign: 'center', marginTop: '12px' }}>
  送出後，我們會依照您的需求內容初步判斷適合的整合方向，並盡快與您聯繫。
</p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* LINE QR MODAL */}
      {qrModalOpen && (
        <div className="qr-modal-overlay" onClick={() => setQrModalOpen(false)}>
          <div className="qr-modal-box" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
             <span style={{ color: '#C6A75E', fontWeight: 700, fontSize: '1.1rem' }}>LINE 一對一諮詢</span>
              <button onClick={() => setQrModalOpen(false)} style={{ color: '#FFFFFF' }}><X size={24} /></button>
            </div>

            <p style={{ fontSize: '0.95rem', color: '#E8DCC8' }}>請掃描上方 QR Code 或直接加入好友進行整合諮詢</p>

           <div className="simulated-qr">
  <img src={lineQr} alt="螺絲帽先生 LINE 一對一諮詢 QR Code" className="line-qr-img" />
</div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%' }}>
              <span style={{ fontSize: '0.9rem', color: '#B8B0A2' }}>LINE ID：Baroness59420</span>
<span style={{ fontSize: '0.9rem', color: '#B8B0A2' }}>聯絡電話：0976-110-510</span>
<span style={{ fontSize: '0.9rem', color: '#B8B0A2' }}>Email：zxunimedia@gmail.com</span>
            </div>

            <LiquidGlassButton variant="primary" onClick={() => setQrModalOpen(false)} style={{ width: '100%' }}>
              關閉視窗
            </LiquidGlassButton>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="footer-top">
          <div className="footer-brand-col">
            <div className="header-brand">
              <div className="brand-icon-box" style={{ width: '38px', height: '38px' }}>
                <Hexagon size={22} strokeWidth={2.5} />
              </div>
              <div className="brand-text-group">
                <span className="brand-title" style={{ fontSize: '1.1rem' }}>螺絲帽先生</span>
                <span className="brand-subtitle">AI 跨媒體整合顧問</span>
              </div>
            </div>

            <p className="footer-brand-desc">
              螺絲帽先生協助中小企業整合 AI、自動化、網站、企業系統、SEO/GEO、Google 商家、數位廣告、社群內容與聲譽管理，打造真正能落地執行的跨媒體整合解決方案。
            </p>

            <div className="footer-contact-list">
  <div className="footer-contact-item">
    <Mail size={18} color="#C6A75E" />
    <span>Email：zxunimedia@gmail.com</span>
  </div>
              <div className="footer-contact-item">
    <Phone size={18} color="#C6A75E" />
    <span>諮詢電話：0976-110-510</span>
  </div>

  <div className="footer-contact-item">
    <QrCode size={18} color="#C6A75E" />
    <span>LINE ID：Baroness59420</span>
  </div>
</div>
          </div>

          <div className="footer-services-col">
            <span className="footer-col-title">整合服務模組分類</span>
            <div className="footer-services-grid">
              <a href="#services" className="footer-service-link"><ArrowRight size={14} /> AI 導入與自動化</a>
              <a href="#services" className="footer-service-link"><ArrowRight size={14} /> 網站與數位門面</a>
              <a href="#services" className="footer-service-link"><ArrowRight size={14} /> 企業系統與流程管理</a>
              <a href="#services" className="footer-service-link"><ArrowRight size={14} /> 搜尋曝光與廣告代操</a>
              <a href="#services" className="footer-service-link"><ArrowRight size={14} /> 品牌策略與內容企劃</a>
              <a href="#services" className="footer-service-link"><ArrowRight size={14} /> 聲譽管理與公關危機處理</a>
              <a href="#portfolio" className="footer-service-link"><ArrowRight size={14} /> 真實作品與案例</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} 螺絲帽先生｜AI 跨媒體整合顧問. All rights reserved.</p>
          <p style={{ color: '#6A655D', fontSize: '0.82rem' }}>
  AI 導入｜網站系統｜搜尋曝光｜品牌與聲譽整合
</p>
        </div>
      </footer>
    </div>
  );
}
