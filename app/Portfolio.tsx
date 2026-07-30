"use client";

/* eslint-disable @next/next/no-img-element */
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import DecryptedText from "./components/DecryptedText";
import MagicBento, { MagicBentoCard } from "./components/MagicBento";
import Plasma from "./components/Plasma";
import SpecularButton from "./components/SpecularButton";
import SplitText from "./components/SplitText";

const navItems = [
  { href: "#works", en: "Works", cn: "项目" },
  { href: "#about", en: "About", cn: "关于" },
  { href: "#capabilities", en: "Capabilities", cn: "能力" },
] as const;

const projects = [
  {
    number: "01",
    year: "2026",
    name: "Tomorrowland Los Angeles",
    role: "Stage Creative Designer",
    roleCn: "舞台创意设计师",
    summary: "舞台视觉概念开发、空间创意设计与国际团队创意沟通。",
    image: "/projects/tomorrowland.webp",
    imageAlt: "暗色机械结构与暖白灯光构成的概念舞台",
  },
  {
    number: "02",
    year: "2019—2020",
    name: "Cercle Festival, France",
    role: "Show Production Coordinator",
    roleCn: "演出制作协调",
    summary: "国际演出制作、海外团队沟通与现场技术执行协调。",
    image: "/projects/cercle.webp",
    imageAlt: "历史建筑庭院中的极简电子演出装置",
  },
  {
    number: "03",
    year: "2013—2018",
    name: "长城电音节",
    role: "Founding Team Member",
    roleCn: "创始发起成员",
    summary: "音乐节早期项目策划、整体创意方向规划及项目筹备。",
    image: "/projects/daolang.webp",
    imageAlt: "水墨山形层叠结构构成的音乐节概念舞台",
  },
  {
    number: "04",
    year: "2024—2025",
    name: "永不独行音乐节",
    role: "Creative Team",
    roleCn: "创意团队",
    summary: "参与整体创意方向规划、舞台视觉延展与项目执行支持。",
    image: "/projects/never-alone.webp",
    imageAlt: "黑色巨型板块与橙色灯光构成的音乐节概念舞台",
  },
  {
    number: "05",
    year: "2026",
    name: "《声生不息》广州站",
    role: "Interactive Media Designer",
    roleCn: "交互媒体设计师",
    summary: "为现场互动视觉、LED 内容与媒体系统建立统一呈现。",
    image: "/projects/interactive-media.webp",
    imageAlt: "由发光曲面与声波纹理构成的交互媒体概念舞台",
  },
] as const;

const capabilities = [
  {
    number: "01",
    title: "舞台创意设计",
    en: "Stage Creative",
    text: "从概念语言、空间叙事到视觉落地，建立完整的现场体验。",
  },
  {
    number: "02",
    title: "交互媒体设计",
    en: "Interactive Media",
    text: "连接 LED 内容、互动视觉与媒体系统，让画面回应现场节奏。",
  },
  {
    number: "03",
    title: "演出制作统筹",
    en: "Show Production",
    text: "梳理流程、团队与技术协作，在复杂条件下推动项目落地。",
  },
  {
    number: "04",
    title: "艺人资源协调",
    en: "Artist Coordination",
    text: "覆盖国际艺人沟通、后台管理、演出流程与现场执行。",
  },
  {
    number: "05",
    title: "空间规划",
    en: "Spatial Planning",
    text: "以观众视角组织舞台、会展与大型现场的空间关系。",
  },
  {
    number: "06",
    title: "国际团队协作",
    en: "Global Collaboration",
    text: "熟悉跨文化沟通与国际项目商务、制作和执行工作流。",
  },
] as const;

export function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const [activeProject, setActiveProject] = useState(0);
  const [heroTitleComplete, setHeroTitleComplete] = useState(false);
  const projectViewportRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({
    active: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let frame = 0;

    const updateHeader = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY;

      if (menuOpen || currentScrollY <= 80) {
        setHeaderHidden(false);
      } else if (delta > 6) {
        setHeaderHidden(true);
      } else if (delta < -6) {
        setHeaderHidden(false);
      }

      lastScrollY = currentScrollY;
      frame = 0;
    };

    const handleScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateHeader);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const goToProject = (index: number) => {
    const viewport = projectViewportRef.current;
    if (!viewport) return;

    const nextIndex = (index + projects.length) % projects.length;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    viewport.scrollTo({
      left: viewport.clientWidth * nextIndex,
      behavior: reducedMotion ? "auto" : "smooth",
    });
    setActiveProject(nextIndex);
  };

  const syncActiveProject = () => {
    const viewport = projectViewportRef.current;
    if (!viewport || viewport.clientWidth === 0) return;

    const nextIndex = Math.round(viewport.scrollLeft / viewport.clientWidth);
    if (nextIndex !== activeProject && projects[nextIndex]) {
      setActiveProject(nextIndex);
    }
  };

  const handleProjectKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToProject(activeProject - 1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goToProject(activeProject + 1);
    }
  };

  const handleProjectPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;

    const viewport = projectViewportRef.current;
    if (!viewport) return;

    dragState.current = {
      active: true,
      startX: event.clientX,
      scrollLeft: viewport.scrollLeft,
      moved: false,
    };
    viewport.setPointerCapture(event.pointerId);
    viewport.classList.add("is-dragging");
  };

  const handleProjectPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const viewport = projectViewportRef.current;
    if (!viewport || !dragState.current.active) return;

    if (Math.abs(event.clientX - dragState.current.startX) > 6) {
      dragState.current.moved = true;
    }
    viewport.scrollLeft =
      dragState.current.scrollLeft - (event.clientX - dragState.current.startX);
  };

  const handleProjectPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const viewport = projectViewportRef.current;
    if (!viewport || !dragState.current.active) return;

    dragState.current.active = false;
    if (viewport.hasPointerCapture(event.pointerId)) {
      viewport.releasePointerCapture(event.pointerId);
    }
    viewport.classList.remove("is-dragging");
    goToProject(Math.round(viewport.scrollLeft / viewport.clientWidth));
  };

  const handleProjectImageClick = (index: number) => {
    if (dragState.current.moved) {
      dragState.current.moved = false;
      return;
    }
    goToProject(index + 1);
  };

  return (
    <main>
      <header
        className={`site-header ${headerHidden ? "is-hidden" : ""}`}
      >
        <a className="wordmark" href="#top" aria-label="Yokkin 首页">
          YK<span>.</span>
        </a>

        <nav className="desktop-nav" aria-label="主导航">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.en} <span>/ {item.cn}</span>
            </a>
          ))}
        </nav>

        <a className="header-contact" href="#contact">
          Contact <span>/ 联系</span>
        </a>

        <button
          className={`menu-button ${menuOpen ? "is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "关闭菜单" : "打开菜单"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((value) => !value)}
        >
          <i />
          <i />
        </button>
      </header>

      <nav
        className={`mobile-menu ${menuOpen ? "is-open" : ""}`}
        id="mobile-menu"
        aria-label="移动端导航"
      >
        {[...navItems, { href: "#contact", en: "Contact", cn: "联系" }].map(
          (item, index) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              <span>0{index + 1}</span>
              {item.en}
              <small>{item.cn}</small>
            </a>
          ),
        )}
      </nav>

      <section className="hero" id="top">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/projects/tomorrowland.webp"
          aria-hidden="true"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="hero-shade" />

        <div className="hero-content">
          <p className="eyebrow">Based in China · Working Worldwide</p>
          <div className="hero-title-row">
            <SplitText
              tag="h1"
              text="YOKKIN"
              className="hero-title"
              delay={70}
              duration={1.35}
              ease="power4.out"
              splitType="chars"
              from={{ opacity: 0, yPercent: 115, rotateX: -42 }}
              to={{ opacity: 1, yPercent: 0, rotateX: 0 }}
              threshold={0.1}
              rootMargin="0px"
              textAlign="left"
              onLetterAnimationComplete={() => setHeroTitleComplete(true)}
            />

            <div className="hero-roles" aria-live="polite">
              {heroTitleComplete && (
                <DecryptedText
                  text={
                    "VISUAL DESIGNER / 视觉设计师\nINTERACTION DESIGNER / 交互设计师\nDJ · MUSIC PRODUCER / 音乐制作人"
                  }
                  speed={18}
                  sequential
                  revealDirection="start"
                  characters="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·"
                  animateOn="view"
                  className="hero-role-revealed"
                  encryptedClassName="hero-role-encrypted"
                  parentClassName="hero-role-decrypted"
                />
              )}
            </div>
          </div>

          <div className="hero-bottom">
            <p className="hero-intro">
              为舞台、现场与数字体验
              <br />
              创造有记忆点的视觉系统。
            </p>
          </div>
        </div>
      </section>

      <section className="about section-shell" id="about">
        <div className="section-heading" data-reveal>
          <h2>
            设计不止是画面，
            <br />
            更是一次现场如何发生。
          </h2>
        </div>

        <div className="about-layout">
          <div className="about-statement" data-reveal>
            <p>
              拥有十余年大型音乐节、演唱会及国际演出项目经验，专注于舞台设计、
              演出制作、艺人统筹、交互媒体及大型现场执行。
            </p>
            <p>
              从创意概念到技术协作，从国际团队沟通到最终落地，我希望让视觉、
              空间与音乐成为同一种语言。
            </p>
          </div>

          <div className="about-stats" data-reveal>
            <div>
              <strong>10+</strong>
              <span>Years / 行业经验</span>
            </div>
            <div>
              <strong>10</strong>
              <span>Major Projects / 大型项目</span>
            </div>
          </div>
        </div>
      </section>

      <section className="works section-shell" id="works">
        <div className="section-heading works-heading" data-reveal>
          <h2>精选项目</h2>
          <p className="concept-note">
            Due to project delivery and copyright restrictions, only proposal
            concept visuals are shown here.
          </p>
        </div>

        <div className="project-carousel" data-reveal>
          <div
            className="project-viewport"
            ref={projectViewportRef}
            role="region"
            aria-label="精选项目滑动预览"
            tabIndex={0}
            onScroll={syncActiveProject}
            onKeyDown={handleProjectKeyDown}
            onPointerDown={handleProjectPointerDown}
            onPointerMove={handleProjectPointerMove}
            onPointerUp={handleProjectPointerUp}
            onPointerCancel={handleProjectPointerUp}
          >
            <div className="project-list">
              {projects.map((project, index) => (
                <article
                  className={`project-card ${
                    activeProject === index ? "is-active" : ""
                  }`}
                  key={project.name}
                  aria-hidden={activeProject !== index}
                >
                  <SpecularButton
                    className="project-image-button"
                    radius={0}
                    tint="#ffffff"
                    tintOpacity={0}
                    blur={0}
                    lineColor="#ff6038"
                    baseColor="#3d3a34"
                    intensity={1.15}
                    shineSize={18}
                    shineFade={34}
                    thickness={1}
                    speed={0.3}
                    followMouse
                    proximity={360}
                    autoAnimate={false}
                    aria-label={`切换到下一个项目，当前为 ${project.name}`}
                    tabIndex={activeProject === index ? 0 : -1}
                    onClick={() => handleProjectImageClick(index)}
                  >
                    <span className="project-image">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        loading={index === 0 ? "eager" : "lazy"}
                        decoding="async"
                      />
                    </span>
                  </SpecularButton>
                  <div className="project-info">
                    <h3>{project.name}</h3>
                    <p className="project-role">
                      {project.role} <span>/ {project.roleCn}</span>
                    </p>
                    <p className="project-summary">{project.summary}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="project-controls">
            <div className="project-dots" aria-label="选择项目">
              {projects.map((project, index) => (
                <button
                  key={project.name}
                  type="button"
                  className={activeProject === index ? "is-active" : ""}
                  aria-label={`查看项目 ${index + 1}：${project.name}`}
                  aria-current={activeProject === index ? "true" : undefined}
                  onClick={() => goToProject(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="dj-showcase section-shell" id="dj-set">
        <div className="dj-showcase-heading" data-reveal>
          <p>Live Performance / 现场演出</p>
          <div className="dj-pressure-wrap">
            <h2 className="dj-static-title">Hybrid DJ Set</h2>
          </div>
        </div>

        <div className="dj-video" data-reveal>
          <iframe
            src="https://player.bilibili.com/player.html?isOutside=true&bvid=BV1WpwLz6EDx&p=1&high_quality=1&danmaku=0"
            title="打铁工厂Vol.11 | 4 deck Hybird Techno | 环山公路"
            loading="eager"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        </div>

        <div className="dj-video-meta" data-reveal>
          <div>
            <span>Latest Release / 最新发布</span>
            <h3 className="dj-video-title">
              打铁工厂Vol.11 | 4 deck Hybird Techno | 环山公路
            </h3>
          </div>
          <div className="dj-video-actions">
            <time dateTime="2026-03-16">2026.03.16</time>
            <a
              href="https://www.bilibili.com/video/BV1WpwLz6EDx"
              target="_blank"
              rel="noreferrer"
            >
              Watch on Bilibili / 前往哔哩哔哩
              <b aria-hidden="true">↗</b>
            </a>
          </div>
        </div>
      </section>

      <section className="capabilities section-shell" id="capabilities">
        <div className="section-heading capability-heading" data-reveal>
          <h2>
            从想法到现场，
            <br />
            保持完整的创造力。
          </h2>
        </div>

        <div className="capability-grid-shell">
          <div className="capability-plasma" aria-hidden="true">
            <Plasma
              color="#ff6038"
              speed={0.5}
              direction="forward"
              scale={1.15}
              opacity={0.72}
              mouseInteractive={false}
              renderScale={0.5}
              maxDpr={1.25}
              targetFps={30}
              iterations={48}
            />
          </div>

          <MagicBento
            className="capability-grid"
            textAutoHide={false}
            enableStars
            enableSpotlight
            enableBorderGlow
            enableTilt
            enableMagnetism
            clickEffect
            spotlightRadius={320}
            particleCount={12}
            glowColor="255, 96, 56"
          >
            {capabilities.map((item) => (
              <MagicBentoCard key={item.number} data-reveal>
                <div className="capability-top">
                  <span>{item.number}</span>
                  <i aria-hidden="true" />
                </div>
                <p className="capability-en">{item.en}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </MagicBentoCard>
            ))}
          </MagicBento>
        </div>
      </section>

      <footer className="contact" id="contact">
        <video
          className="contact-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        >
          <source src="/contact-video.mp4" type="video/mp4" />
        </video>
        <div className="contact-video-shade" aria-hidden="true" />
        <div className="contact-content" data-reveal>
          <h2>
            LET&apos;S CREATE
            <br />
            THE NEXT <em>LIVE</em>
            <br />
            EXPERIENCE.
          </h2>
          <p className="contact-cn">一起创造下一次现场体验。</p>
          <a
            className="xiaohongshu-link"
            href="https://www.xiaohongshu.com/user/profile/5dc686e50000000001005249"
            target="_blank"
            rel="noreferrer"
          >
            <span>小红书 / REDNOTE</span>
            <strong>@Yokkin</strong>
            <b aria-hidden="true">↗</b>
          </a>
        </div>

        <div className="contact-footer">
          <span>© 2026 Yokkin</span>
          <span>Visual · Interaction · Music</span>
          <a href="#top">Back to top / 返回顶部 ↑</a>
        </div>
      </footer>

    </main>
  );
}
