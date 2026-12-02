import { BrowserRouter, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom'
import { lazy, Suspense, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { ThemeProvider } from './contexts/ThemeContext'
import ProtectedRoute from './components/ProtectedRoute'
import ThemeLanguageSwitcher from './components/ThemeLanguageSwitcher'
import ScrollToTop from './components/ScrollToTop'
import { isZhLocale } from './utils/locale'
import { isHeroRoute } from './utils/nav'
import { automotiveHousing, medicalPanelHousing } from './data/companyPhotos'
import { usePageMeta } from './hooks/usePageMeta'

// Lazy load pages for code splitting
const About = lazy(() => import('./pages/About'))
const Pricing = lazy(() => import('./pages/Pricing'))
const FAQ = lazy(() => import('./pages/FAQ'))
const BlogHome = lazy(() => import('./pages/BlogHome'))
const NewsArticle = lazy(() => import('./pages/NewsArticle'))
const PortfolioOverview = lazy(() => import('./pages/PortfolioOverview'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))

// Admin pages
const AdminLogin = lazy(() => import('./pages/admin/Login'))
const AdminDashboard = lazy(() => import('./pages/admin/Dashboard'))
const AdminNewsList = lazy(() => import('./pages/admin/NewsList'))
const AdminNewsEdit = lazy(() => import('./pages/admin/NewsEdit'))
const AdminSettings = lazy(() => import('./pages/admin/Settings'))

// Loading fallback component
function PageLoader() {
  const { t } = useTranslation()
  return (
    <div className="d-flex justify-content-center align-items-center py-5" style={{ minHeight: '50vh' }}>
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">{t('common.loading')}</span>
      </div>
    </div>
  )
}

function Navbar() {
  const { isAuthenticated, admin, logout } = useAuth()
  const { t } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()
  const isHero = isHeroRoute(location.pathname)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close the mobile menu after navigating to a new route.
  useEffect(() => {
    setMobileMenuOpen(false)
  }, [location.pathname])

  // Helper to check if a path is active
  const isActive = (path: string) => location.pathname === path
  const isDropdownActive = (paths: string[]) => paths.some(p => location.pathname === p)

  return (
    <nav className={`navbar navbar-expand-lg navbar-light bg-white fixed-top ${scrolled ? 'navbar-scrolled' : ''} ${isHero ? 'navbar-hero-shell' : ''} ${isHero && !scrolled ? 'navbar-floating' : ''}`}>
      <div className="container px-4 px-lg-5">
        <Link className="navbar-brand text-dark fw-bold d-flex align-items-center" to="/">
          <img src="/logo.svg" alt={t('nav.brand')} className="me-2" style={{ height: '32px', width: 'auto' }} />
          {t('nav.brand')}
        </Link>
        <button
          className="navbar-toggler border-0"
          type="button"
          aria-controls="navbarSupportedContent"
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse ${mobileMenuOpen ? 'show' : ''}`} id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className={`nav-link ${isActive('/') ? 'nav-link-active' : ''}`} to="/">{t('nav.home')}</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isActive('/about') ? 'nav-link-active' : ''}`} to="/about">{t('nav.about')}</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isActive('/pricing') ? 'nav-link-active' : ''}`} to="/pricing">{t('nav.products')}</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isActive('/contact') ? 'nav-link-active' : ''}`} to="/contact">{t('nav.contact')}</Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isDropdownActive(['/blog-home', '/blog-post']) ? 'nav-link-active' : ''}`} to="/blog-home">
                {t('nav.techNews')}
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isDropdownActive(['/portfolio-overview', '/portfolio-item']) ? 'nav-link-active' : ''}`} to="/portfolio-overview">
                {t('nav.portfolio')}
              </Link>
            </li>
          </ul>
          <div className="navbar-controls">
            <ThemeLanguageSwitcher />
            <div className="vr d-none d-lg-block"></div>
            {isAuthenticated ? (
              <div className="btn-group btn-group-sm">
                <Link to="/admin" className="btn btn-outline-primary">
                  <i className="bi bi-speedometer2 me-1"></i>{admin?.username}
                </Link>
                <button className="btn btn-outline-primary" onClick={logout} title={t('common.logout')}>
                  <i className="bi bi-box-arrow-right"></i>
                </button>
              </div>
            ) : (
              <Link to="/admin/login" className="btn btn-login btn-sm">
                <i className="bi bi-person-fill me-1"></i>{t('common.login')}
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

function Footer() {
  const { t, i18n } = useTranslation()
  const isZh = isZhLocale(i18n.language)
  const footerColumns = [
    {
      title: isZh ? '制造能力' : 'Capabilities',
      links: [
        { to: '/pricing', label: isZh ? '制造能力总览' : 'Manufacturing Capabilities' },
        { to: '/pricing', label: isZh ? '设备与材料范围' : 'Equipment & Materials' },
        { to: '/pricing', label: isZh ? '质量与交付' : 'Quality & Delivery' }
      ]
    },
    {
      title: isZh ? '项目支持' : 'Project Support',
      links: [
        { to: '/contact', label: isZh ? '提交项目需求' : 'Project Inquiry' },
        { to: '/portfolio-overview', label: isZh ? '项目案例' : 'Program Examples' },
        { to: '/faq', label: isZh ? '常见问题' : 'FAQ' }
      ]
    },
    {
      title: isZh ? '公司信息' : 'Company',
      links: [
        { to: '/about', label: t('nav.about') },
        { to: '/blog-home', label: isZh ? '技术资讯' : 'Technical News' },
        { to: '/contact', label: t('nav.contact') }
      ]
    }
  ]

  const qualityMarks = isZh
    ? ['ISO 9001 / ISO 13485', '10万级洁净制造', 'PEEK / PEI / PPSU']
    : ['ISO 9001 / ISO 13485', 'Class 100K clean manufacturing', 'PEEK / PEI / PPSU']

  const footerFacts = isZh
    ? [
        { label: '地址', value: '上海市宝山区金勺路 1688 号 19 幢' },
        { label: '支持', value: '模具、注塑、表面工艺、装配' },
        { label: '理念', value: '专业、诚信、开拓、创新' }
      ]
    : [
        { label: 'Location', value: 'Building 19, No. 1688 Jinshao Road, Baoshan District, Shanghai' },
        { label: 'Coverage', value: 'Tooling, molding, finishing, assembly' },
        { label: 'Values', value: 'Professionalism, integrity, initiative, innovation' }
      ]

  return (
    <footer className="site-footer mt-auto">
      <div className="container px-4 px-lg-5">
        <div className="row g-5 site-footer-main">
          <div className="col-lg-6">
            <div className="site-footer-brand">
              <img src="/logo.svg" alt={t('nav.brand')} />
              <div>
                <p className="site-footer-kicker mb-2">{isZh ? '上海奎星电子科技有限公司' : 'Shanghai Kuixing Electronics Technology Co., Ltd.'}</p>
                <h2 className="site-footer-title mb-3">SHKX MOLDING</h2>
              </div>
            </div>
            <p className="site-footer-copy mb-4">
              {isZh
                ? '始于 2005 年，专注精密模具、注塑成型与特种塑料加工，提供喷漆、印刷、烫金及组装配套服务。'
                : 'Established in 2005, we provide precision tooling, injection molding and specialty plastic processing, with painting, printing, hot stamping and assembly.'}
            </p>
            <div className="site-footer-tags">
              {qualityMarks.map((mark) => (
                <span key={mark}>{mark}</span>
              ))}
            </div>
            <div className="site-footer-facts">
              {footerFacts.map((fact) => (
                <div key={fact.label} className="site-footer-fact">
                  <span>{fact.label}</span>
                  <strong>{fact.value}</strong>
                </div>
              ))}
            </div>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title} className="col-6 col-lg-2">
              <p className="site-footer-heading">{column.title}</p>
              <div className="site-footer-links">
                {column.links.map((link) => (
                  <Link key={link.label} to={link.to}>{link.label}</Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="site-footer-bottom">
          <div className="small">{t('footer.copyright')} {new Date().getFullYear()}</div>
          <div className="site-footer-bottom-links">
            <a href="#">{t('footer.privacy')}</a>
            <a href="#">{t('footer.terms')}</a>
            <Link to="/contact">{t('nav.contact')}</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

function HomePage() {
  const { t, i18n } = useTranslation()
  const isZh = isZhLocale(i18n.language)

  usePageMeta(
    isZh ? '上海奎星电子科技 | 精密模具与注塑成型' : 'Shanghai Kuixing Electronics | Precision Molding',
    isZh
      ? '上海奎星电子科技专注精密模具设计制造、注塑成型与特种塑料加工，服务医疗器械、汽车零部件与电子电器行业。'
      : 'Precision tooling, injection molding and specialty plastics for medical, automotive and electronics programs.'
  )

  const services = [
    {
      icon: 'bi-gear-fill',
      title: t('features.moldMaking.title'),
      description: t('features.moldMaking.description'),
      tags: isZh ? ['CNC加工', '精密模具', '高精度'] : ['CNC', 'Precision Mold', 'High Accuracy']
    },
    {
      icon: 'bi-droplet-fill',
      title: t('features.injection.title'),
      description: t('features.injection.description'),
      tags: isZh ? ['50–800T', '特种塑料', '洁净注塑'] : ['50–800T', 'Specialty plastics', 'Cleanroom molding']
    },
    {
      icon: 'bi-palette-fill',
      title: t('features.surface.title'),
      description: t('features.surface.description'),
      tags: isZh ? ['喷漆流水线', 'UV工艺', '丝印'] : ['Painting lines', 'UV finishing', 'Screen printing']
    },
    {
      icon: 'bi-tools',
      title: t('features.assembly.title'),
      description: t('features.assembly.description'),
      tags: isZh ? ['配套组装', '外观检查', '过程品管'] : ['Assembly', 'Appearance checks', 'Process quality']
    }
  ]

  const trustItems = isZh ? [
    { icon: 'bi-shield-check', text: 'ISO9001 / IATF16949 / ISO13485' },
    { icon: 'bi-people', text: '100 多名员工 · 40 多名技术骨干' },
    { icon: 'bi-gear', text: '50–800T 注塑设备' },
    { icon: 'bi-building', text: '10万级无尘车间' }
  ] : [
    { icon: 'bi-shield-check', text: 'ISO9001 / IATF16949 / ISO13485' },
    { icon: 'bi-people', text: '100+ employees · 40+ core technical staff' },
    { icon: 'bi-gear', text: '50–800T molding capacity' },
    { icon: 'bi-building', text: 'Class 100K Clean Room' }
  ]

  const processSteps = isZh ? [
    {
      index: '01',
      title: '前期评审',
      description: '结合零件图纸、材料与使用要求，沟通模具结构和成型方案。'
    },
    {
      index: '02',
      title: '成型与表面工艺',
      description: '衔接注塑、喷漆、UV、丝印、移印、烫金与组装，减少多环节协调。'
    },
    {
      index: '03',
      title: '检测与交付',
      description: '围绕尺寸、外观与装配要求落实过程品管，按确认的要求组织交付。'
    }
  ] : [
    {
      index: '01',
      title: 'Engineering review',
      description: 'We review part drawings, materials and end-use requirements to discuss tooling and molding plans.'
    },
    {
      index: '02',
      title: 'Molding and finishing',
      description: 'Molding, painting, UV finishing, screen printing, pad printing, hot stamping and assembly are coordinated together.'
    },
    {
      index: '03',
      title: 'Inspection and release',
      description: 'Process quality checks focus on dimensions, appearance and fit, with delivery organized around agreed requirements.'
    }
  ]

  const heroNotes = isZh ? [
    'PEEK / PEI / PPSU 等高性能材料',
    '模具 + 注塑 + 表面处理一体化',
    '服务分析仪器、医疗器械、汽车与传感器领域'
  ] : [
    'High-performance plastics including PEEK, PEI, and PPSU',
    'Integrated tooling, molding, and finishing',
    'Serving analytical instruments, medical devices, automotive parts and sensors'
  ]

  const sectors = isZh ? [
    '医疗器械',
    '汽车零部件',
    '电子电器',
    '智能家居'
  ] : [
    'Medical devices',
    'Automotive parts',
    'Electronics',
    'Smart home'
  ]

  const heroHeadline = isZh
    ? <><span>精密模具与</span><wbr /><span>特种塑料加工</span></>
    : 'Precision Tooling & Custom Plastic Parts'
  const heroIntro = isZh
    ? '专注 PEEK、PEI、PPSU 等材料加工，提供模具设计、注塑成型、表面处理与组装服务，服务分析仪器、医疗器械及汽车零部件等领域。'
    : 'Custom processing in PEEK, PEI, PPSU and other engineering plastics, with integrated tooling, molding, finishing and assembly for analytical instruments, medical devices and automotive parts.'

  const heroStatus = isZh ? '始于 2005 年 · 专注精密模塑' : 'Precision molding since 2005'

  const heroSpecs = isZh ? [
    { label: '质量体系', value: 'ISO 9001 / IATF 16949 / ISO 13485' },
    { label: '环境', value: '10万级洁净车间' }
  ] : [
    { label: 'Quality systems', value: 'ISO 9001 / IATF 16949 / ISO 13485' },
    { label: 'Environment', value: 'Class 100K cleanroom' }
  ]

  const [sampleType, setSampleType] = useState<'automotive' | 'medical'>('automotive')
  const lang = isZh ? 'zh' : 'en'
  const sample = sampleType === 'automotive' ? automotiveHousing : medicalPanelHousing
  const sampleNote = sampleType === 'automotive'
    ? (isZh
        ? '开模前，我们会对照装配图核对安装孔的位置，再结合壳体壁厚检查加强筋的尺寸。'
        : 'Before cutting the mold, we check the hole positions against the assembly drawing and review the rib dimensions alongside the housing wall thickness.')
    : (isZh
        ? '面板开口要与内部组件对齐。评审时一起核对开口尺寸、按键位置和外观要求。有洁净要求的配件可安排在 10 万级车间注塑。'
        : 'Panel openings need to align with the components inside. We review cutout dimensions, control positions and finish together. Parts that require clean molding can run in our Class 100K workshop.')

  return (
    <>
      <header className="homepage-hero">
        <div className="container px-4 px-lg-5">
          <div className="hero-layout">
            <div className="hero-copy">
              <div className="hero-status">
                <span className="hero-status-dot"></span>
                <span>{heroStatus}</span>
              </div>
              <p className="hero-kicker">{isZh ? '上海奎星电子科技有限公司' : 'Shanghai Kuixing Electronics Technology Co., Ltd.'}</p>
              <h1 className="hero-title text-white">{heroHeadline}</h1>
              <p className="hero-subtitle text-white">{heroIntro}</p>

              <div className="hero-cta">
                <a className="btn-cta-primary" href="#features">
                  {isZh ? '查看制造能力' : 'Explore Capabilities'}
                </a>
                <Link className="btn-cta-secondary" to="/contact">
                  {isZh ? '咨询定制加工' : 'Discuss Your Part'}
                </Link>
              </div>
            </div>

            <div className="hero-side">
              <div className="hero-spec-panel">
                {heroSpecs.map((spec) => (
                  <div key={spec.label} className="hero-spec-item">
                    <span>{spec.label}</span>
                    <strong>{spec.value}</strong>
                  </div>
                ))}
              </div>

              <div className="hero-note-list">
                {heroNotes.map((note) => (
                  <p key={note}>{note}</p>
                ))}
              </div>

              <div className="trust-indicators">
                {trustItems.map((item) => (
                  <div key={item.text} className="trust-item">
                    <i className={`bi ${item.icon}`}></i>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="hero-transition"></div>

      <section className="services-section bg-light" id="features">
        <div className="container px-4 px-lg-5">
          <div className="row align-items-end">
            <div className="col-lg-5 mb-4 mb-lg-0">
              <div className="section-header section-header-compact">
                <p className="section-kicker">{isZh ? '核心能力' : 'Core Capabilities'}</p>
                <h2 className="section-title">{t('features.title')}</h2>
                <p className="section-subtitle mb-0">
                  {isZh ? '模具设计、注塑成型、表面处理与组装协同配套，让塑料零件从开发走向成品。' : 'Tool design, injection molding, finishing and assembly connect plastic part development with finished products.'}
                </p>
              </div>
            </div>
            <div className="col-lg-7">
              <p className="section-support-text mb-0">
                {isZh ? '配备 CNC 加工中心、50–800T 注塑设备、两条喷漆流水线及一条 UV 喷漆线，支持不同材料与工艺需求。' : 'CNC machining centers, 50–800T molding machines, two painting lines and one UV painting line support a range of material and process requirements.'}
              </p>
            </div>
          </div>

          <div className="service-rows">
            {services.map((service, i) => (
              <article key={service.title} className="service-row">
                <div className="service-row-index">0{i + 1}</div>
                <div className="service-icon">
                  <i className={`bi ${service.icon}`}></i>
                </div>
                <div className="service-row-content">
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-description">{service.description}</p>
                </div>
                <div className="industry-tags service-row-tags">
                  {service.tags.map((tag) => (
                    <span key={tag} className="industry-tag">{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="detail-section">
        <div className="container px-4 px-lg-5">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <div className="detail-image-wrap">
                <img
                  className="detail-image"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDe_pVGlGuGi9Dx6Eoy5hEq8NuGhBy8IBtjIaDL6zlqWQe7cW5BuTIT-0P_mP8cENnx70EuEJMuMNjLB_-Ic0uRKbi5_KtgsKXpuYlQd5O2QtZOVg0qKkVbvpkNSbcnOA7XSb_QSgAz7sO5X1FIw-wm623O6MbGXG-kSA9Mw7NFMgpjSffyBothT4Ng-j-2IBOgk2pmTrDJYt3K-27YQrKgyz4HtFAYytxNsGWkVY32saoxy7AT2GJN2lSLfCEGukswOjsXn4UBCESa"
                  alt={isZh ? '精密制造流程' : 'Precision manufacturing process'}
                />
                <div className="detail-image-badge">
                  <i className="bi bi-activity"></i>
                  <div>
                    <span>{isZh ? '过程可追踪' : 'Process visibility'}</span>
                    <strong>{isZh ? '更适合量产导入' : 'Built for repeatable launch'}</strong>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <p className="section-kicker">{isZh ? '交付流程' : 'Delivery Flow'}</p>
              <h2 className="section-title">
                {isZh ? '从需求确认到成品交付，做好每一道工序。' : 'Care at every stage, from requirements to delivery.'}
              </h2>
              <p className="section-subtitle">
                {isZh ? '坚持“人人品管、过程受控、质量稳定、客户满意”，将质量意识贯穿模具、成型与后处理各环节。' : 'Quality is everyone’s responsibility, with process control connecting toolmaking, molding and finishing.'}
              </p>

              <div className="process-list">
                {processSteps.map((step) => (
                  <div key={step.index} className="process-item">
                    <div className="process-index">{step.index}</div>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="sector-list">
                {sectors.map((sector) => (
                  <span key={sector}>{sector}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="applications" className="part-samples" aria-labelledby="sample-heading">
        <div className="container px-4 px-lg-5">
          <header className="part-samples-heading">
            <h2 id="sample-heading">{isZh ? '汽车与医疗注塑件' : 'Automotive and medical parts'}</h2>
            <div className="sample-picker" role="group" aria-label={isZh ? '选择应用领域' : 'Choose an application'}>
              {(['automotive', 'medical'] as const).map((type) => (
                <button type="button" key={type} aria-pressed={type === sampleType} aria-controls="sample-detail"
                  onClick={() => setSampleType(type)}>
                  {(type === 'automotive' ? automotiveHousing : medicalPanelHousing).category[lang]}
                </button>
              ))}
            </div>
          </header>

          <div className="sample-detail" id="sample-detail">
            <div className="sample-photo">
              <img src={sample.src} alt={sample.title[lang]} loading="lazy" />
            </div>
            <div className="sample-notes">
              <div aria-live="polite" aria-atomic="true">
                <h3>{sample.title[lang]}</h3>
                <p>{sample.caption[lang]}</p>
                <p>{sampleNote}</p>
              </div>
              <Link className="sample-catalog-link" to="/portfolio-overview#portfolio-grid">
                <i className="bi bi-images" aria-hidden="true" />
                {isZh ? '浏览全部产品实拍' : 'Browse all product photos'}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="project-evaluation" className="project-enquiry" aria-labelledby="enquiry-heading">
        <div className="container px-4 px-lg-5">
          <div className="enquiry-layout">
            <div>
              <h2 id="enquiry-heading">{isZh ? '聊聊您要做的零件' : 'Tell us about your part'}</h2>
              <p>{isZh
                ? '零件用在哪里？首批大约做多少件？从这两点说起就好。图纸可以稍后补充，再一起核对关键尺寸、材料和交期。'
                : 'What will the part be used for, and how many do you need in the first run? Start there. Drawings can follow when we discuss dimensions, materials and delivery.'}</p>
            </div>
            <div className="enquiry-actions">
              <Link className="btn-cta-primary" to="/contact">{isZh ? '联系项目团队' : 'Contact the project team'}</Link>
              <Link className="sample-catalog-link" to="/pricing">{isZh ? '查看制造能力' : 'Explore our capabilities'}</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

// Layout wrapper that conditionally shows navbar/footer
function AppLayout() {
  const location = useLocation()
  const isAdminRoute = location.pathname.startsWith('/admin')

  return (
    <div className="d-flex flex-column h-100 min-vh-100">
      <ScrollToTop />
      <main className="flex-shrink-0">
        {!isAdminRoute && <Navbar />}
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/blog-home" element={<BlogHome />} />
            {/* Merged into the combined Tech News page */}
            <Route path="/blog-post" element={<Navigate to="/blog-home" replace />} />
            <Route path="/news/:id" element={<NewsArticle />} />
            <Route path="/portfolio-overview" element={<PortfolioOverview />} />
            {/* Merged into the combined Products page */}
            <Route path="/portfolio-item" element={<Navigate to="/portfolio-overview" replace />} />

            {/* Admin routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/news" element={<ProtectedRoute><AdminNewsList /></ProtectedRoute>} />
            <Route path="/admin/news/new" element={<ProtectedRoute><AdminNewsEdit /></ProtectedRoute>} />
            <Route path="/admin/news/:id/edit" element={<ProtectedRoute><AdminNewsEdit /></ProtectedRoute>} />
            <Route path="/admin/settings" element={<ProtectedRoute><AdminSettings /></ProtectedRoute>} />

            {/* 404 — must stay last */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      {!isAdminRoute && <Footer />}
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <AppLayout />
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}
