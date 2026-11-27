/* ==========================================================================
   OAK & CRUMB 橡木街 · 交互脚本（原生 ES6+，无任何依赖）
   ========================================================================== */
(function () {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------
     1. 页脚年份
  ------------------------------------------------------------------ */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ------------------------------------------------------------------
     2. 吸顶导航：滚动状态
  ------------------------------------------------------------------ */
  const header = $('#siteHeader');
  const toTop = $('#toTop');

  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 12);

    const show = y > 520;
    toTop.hidden = !show;
    requestAnimationFrame(() => toTop.classList.toggle('is-visible', show));
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------
     3. 移动端汉堡菜单
  ------------------------------------------------------------------ */
  const navToggle = $('#navToggle');
  const nav = $('#primaryNav');
  const navBackdrop = $('#navBackdrop');

  const openNav = () => {
    nav.classList.add('is-open');
    navToggle.classList.add('is-open');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', '关闭菜单');
    navBackdrop.hidden = false;
    requestAnimationFrame(() => navBackdrop.classList.add('is-visible'));
    document.body.classList.add('no-scroll');
  };

  const closeNav = () => {
    if (!nav.classList.contains('is-open')) return;
    nav.classList.remove('is-open');
    navToggle.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', '打开菜单');
    navBackdrop.classList.remove('is-visible');
    document.body.classList.remove('no-scroll');
    window.setTimeout(() => { navBackdrop.hidden = true; }, 300);
  };

  navToggle.addEventListener('click', () => {
    nav.classList.contains('is-open') ? closeNav() : openNav();
  });

  navBackdrop.addEventListener('click', closeNav);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeNav();
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 860) closeNav();
  });

  /* ------------------------------------------------------------------
     4. 平滑滚动锚点（自动补偿吸顶导航高度）
  ------------------------------------------------------------------ */
  const HEADER_GAP = 16;

  const scrollToTarget = (target) => {
    const offset = (header?.offsetHeight || 72) + HEADER_GAP;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(top, 0), behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  $$('a[href^="#"]').forEach((link) => {
    const href = link.getAttribute('href');
    if (!href || href === '#') return;

    link.addEventListener('click', (e) => {
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      e.preventDefault();
      closeNav();
      // 延迟一帧，确保同一次点击触发的模态框关闭逻辑已解除 body 滚动锁定
      window.setTimeout(() => {
        scrollToTarget(target);
        try {
          history.replaceState(null, '', href);
        } catch (err) {
          /* 本地 file:// 环境下部分浏览器会限制 history API，忽略即可 */
        }
        setActiveLink(href);
      }, 0);
    });
  });

  /* ------------------------------------------------------------------
     5. 滚动高亮当前导航项（Scroll Spy）
  ------------------------------------------------------------------ */
  const navLinks = $$('.nav-link');
  const sections = navLinks
    .map((l) => document.getElementById(l.getAttribute('href').slice(1)))
    .filter(Boolean);

  const setActiveLink = (hash) => {
    navLinks.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === hash));
  };

  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((en) => en.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveLink('#' + visible.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: [0, 0.2, 0.5, 1] }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ------------------------------------------------------------------
     6. 滚动渐入（IntersectionObserver）
  ------------------------------------------------------------------ */
  const revealEls = $$('.reveal');

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const delay = Number(el.dataset.delay || 0);
          window.setTimeout(() => el.classList.add('is-visible'), delay);
          obs.unobserve(el);
        });
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------
     7. 作品分类筛选
  ------------------------------------------------------------------ */
  const filters = $$('.filter');
  const workCards = $$('.work-card');
  const worksEmpty = $('#worksEmpty');

  filters.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.classList.contains('is-active')) return;

      filters.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      const key = btn.dataset.filter;
      let shown = 0;

      workCards.forEach((card, i) => {
        const match = key === 'all' || card.dataset.category === key;
        card.dataset.hidden = match ? 'false' : 'true';

        if (match) {
          card.classList.remove('is-hidden');
          card.classList.remove('is-hiding');
          shown += 1;

          if (!reduceMotion) {
            card.classList.remove('is-showing');
            void card.offsetWidth; // 强制重排以重放动画
            card.style.animationDelay = i * 45 + 'ms';
            card.classList.add('is-showing');
          }
        } else {
          card.classList.remove('is-showing');
          card.classList.add('is-hiding');
          if (!reduceMotion) {
            window.setTimeout(() => {
              // 期间用户可能已切换筛选，这里再确认一次当前应隐藏状态
              if (card.dataset.hidden === 'true') card.classList.add('is-hidden');
            }, 260);
          } else {
            card.classList.add('is-hidden');
          }
        }
      });

      if (worksEmpty) worksEmpty.hidden = shown !== 0;
    });
  });

  /* ------------------------------------------------------------------
     8. 作品详情模态框
  ------------------------------------------------------------------ */
  const PROJECTS = {
    p1: {
      tag: '烘焙产品',
      title: '山野黑麦酸种',
      desc: '一支把「山野气」装进面包里的产品。我们与云南高山农场共建黑麦基地，用自养酵母与 72 小时低温发酵，做出酸度明亮、回甘明显的酸种面包。',
      client: 'OAK & CRUMB 自有产品线',
      duration: '历时 11 个月研发',
      scope: '配方研发 · 包装设计 · 供应链',
      points: [
        '与农场直采石磨黑麦，建立可追溯原料档案',
        '自养酵母编号管理，每批次出品留样 72 小时',
        '天然果木蒸汽烘焙，形成厚实焦糖外皮',
        '上市首季复购率达到 46%，成为门店销量第一'
      ],
      img: 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=1200&q=80',
      alt: '山野黑麦酸种面包'
    },
    p2: {
      tag: '烘焙产品',
      title: '秋日栗子可颂',
      desc: '秋季限定单品。27 层手工折叠的黄油可颂，包裹现熬燕山板栗馅，入口先是层层酥脆，再是绵密温润的栗香。',
      client: 'OAK & CRUMB 季节限定系列',
      duration: '每年 9 月 – 12 月供应',
      scope: '产品研发 · 季节企划 · 门店推广',
      points: [
        '选用 27 层折叠工艺，黄油含量不低于 82%',
        '板栗馅每日现熬，零添加防腐剂',
        '搭配季节限定包装与门店橱窗视觉',
        '被本地生活媒体评为「当年最值得排队的可颂」'
      ],
      img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1200&q=80',
      alt: '秋日栗子可颂'
    },
    p3: {
      tag: '品牌策划',
      title: '橡木街冬日礼盒',
      desc: '为节日场景重新设计一份温度。从礼盒结构、烫金纹样到内衬纸张，我们把「打开礼盒」当成一次完整的体验来打磨。',
      client: '企业客户定制 · 多个联名品牌',
      duration: '项目周期 8 周',
      scope: '礼盒结构 · 平面视觉 · 打样量产',
      points: [
        '可循环纸质结构，免胶水拼装，运输零破损',
        '烫金纹样取自老店门的木格窗花',
        '支持企业 LOGO 定制与手写贺卡服务',
        '当季共交付 1.2 万盒，客户回购率 100%'
      ],
      img: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=1200&q=80',
      alt: '橡木街冬日礼盒'
    },
    p4: {
      tag: '品牌策划',
      title: '品牌视觉焕新计划',
      desc: '创立七年之后的第一次系统性升级。我们重新梳理了徽标比例、字体系统与包装语言，让品牌既有老店的踏实，也有新街区的清爽。',
      client: 'OAK & CRUMB 橡木街',
      duration: '项目周期 14 周',
      scope: '品牌策略 · 徽标系统 · 包装与门店物料',
      points: [
        '建立一套可复用的品牌字体与色彩规范',
        '设计 3 条包装产线，覆盖日常与礼赠场景',
        '同步输出门店物料手册与制作标准',
        '焕新后 6 个月，社交媒体自然曝光增长约 2.4 倍'
      ],
      img: 'https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&w=1200&q=80',
      alt: '品牌视觉焕新项目'
    },
    p5: {
      tag: '门店体验',
      title: '老城区旗舰店',
      desc: '180㎡ 老屋改造。我们把窑炉搬进客席，让烘焙从后厨走到台前，成为一场可以闻到、看到、吃到现场的演出。',
      client: 'OAK & CRUMB 静安旗舰店',
      duration: '设计与施工共 5 个月',
      scope: '空间设计 · 动线规划 · 灯光与陈列',
      points: [
        '保留原始木梁与砖墙，只做必要的结构加固',
        '开放式烘焙台，顾客可全程观看出炉过程',
        '设置 24 个座位的「慢早餐」区',
        '开业首月日均到店客流突破 1,100 人次'
      ],
      img: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80',
      alt: '老城区旗舰店空间'
    },
    p6: {
      tag: '门店体验',
      title: '城市露台咖啡角',
      desc: '与街区咖啡品牌的共创空间，主打「面包 + 手冲」的慢早餐组合。我们用一条通透的动线，把两个独立品牌缝成了一个场景。',
      client: '拾光咖啡 × OAK & CRUMB',
      duration: '项目周期 10 周',
      scope: '联名企划 · 空间共创 · 运营方案',
      points: [
        '设计共享点单动线，两个品牌一套可视化流程',
        '推出 3 款联名早餐组合，客单价提升约 28%',
        '露台区全天自然采光，成为热门打卡位',
        '上线一个季度，早高峰翻台率提升近四成'
      ],
      img: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1200&q=80',
      alt: '城市露台咖啡角'
    }
  };

  const projectModal = $('#projectModal');
  const modalImg = $('#modalImg');
  const modalTag = $('#modalTag');
  const modalTitle = $('#modalTitle');
  const modalDesc = $('#modalDesc');
  const modalClient = $('#modalClient');
  const modalDuration = $('#modalDuration');
  const modalScope = $('#modalScope');
  const modalPoints = $('#modalPoints');
  const modalPanel = $('.modal-panel');
  let lastFocused = null;

  const openProject = (id) => {
    const data = PROJECTS[id];
    if (!data) return;

    lastFocused = document.activeElement;

    modalImg.classList.remove('is-broken');
    modalImg.src = data.img;
    modalImg.alt = data.alt;
    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalClient.textContent = data.client;
    modalDuration.textContent = data.duration;
    modalScope.textContent = data.scope;
    modalPoints.innerHTML = data.points.map((p) => `<li>${p}</li>`).join('');

    projectModal.hidden = false;
    document.body.classList.add('no-scroll');
    modalPanel.scrollTop = 0;
    window.setTimeout(() => $('.modal-close')?.focus(), 60);
  };

  const closeProject = () => {
    if (projectModal.hidden) return;
    projectModal.hidden = true;
    document.body.classList.remove('no-scroll');
    if (lastFocused instanceof HTMLElement) lastFocused.focus();
  };

  workCards.forEach((card) => {
    card.addEventListener('click', () => openProject(card.dataset.project));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProject(card.dataset.project);
      }
    });
  });

  $$('[data-close-modal]').forEach((el) => el.addEventListener('click', closeProject));

  /* ------------------------------------------------------------------
     9. 表单校验 + 成功提示
  ------------------------------------------------------------------ */
  const form = $('#contactForm');
  const submitBtn = $('#submitBtn');
  const successModal = $('#successModal');
  const successText = $('#successText');
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

  const setError = (name, msg) => {
    const input = form.elements[name];
    const field = input.closest('.field');
    const tip = $(`[data-error-for="${name}"]`, form);
    if (msg) {
      field.classList.add('has-error');
      tip.textContent = msg;
      input.setAttribute('aria-invalid', 'true');
    } else {
      field.classList.remove('has-error');
      tip.textContent = '';
      input.removeAttribute('aria-invalid');
    }
    return !msg;
  };

  const validators = {
    name(v) {
      if (!v.trim()) return '请填写您的姓名，方便我们称呼您。';
      if (v.trim().length < 2) return '姓名至少需要 2 个字符。';
      return '';
    },
    email(v) {
      if (!v.trim()) return '请填写电子邮箱，我们会通过它回复您。';
      if (!EMAIL_RE.test(v.trim())) return '邮箱格式好像不太对，请检查一下。';
      return '';
    },
    message(v) {
      if (!v.trim()) return '请简单描述您的需求。';
      if (v.trim().length < 10) return '描述再详细一点吧，至少 10 个字符。';
      return '';
    }
  };

  Object.keys(validators).forEach((name) => {
    const input = form.elements[name];
    if (!input) return;
    input.addEventListener('input', () => {
      if (input.closest('.field').classList.contains('has-error')) {
        setError(name, validators[name](input.value));
      }
    });
    input.addEventListener('blur', () => {
      if (input.value.trim()) setError(name, validators[name](input.value));
    });
  });

  const showSuccess = (name) => {
    if (successText && name) {
      successText.textContent =
        `${name}，感谢您的信任！我们已收到您的留言，将在 1 个工作日内与您联系。`;
    }
    successModal.hidden = false;
    document.body.classList.add('no-scroll');
    window.setTimeout(() => $('[data-close-toast]', successModal)?.focus(), 60);
  };

  const closeSuccess = () => {
    if (successModal.hidden) return;
    successModal.hidden = true;
    document.body.classList.remove('no-scroll');
  };

  $$('[data-close-toast]').forEach((el) => el.addEventListener('click', closeSuccess));

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let firstInvalid = null;
    let ok = true;

    Object.keys(validators).forEach((name) => {
      const input = form.elements[name];
      if (!input) return;
      const valid = setError(name, validators[name](input.value));
      if (!valid) {
        ok = false;
        if (!firstInvalid) firstInvalid = input;
      }
    });

    if (!ok) {
      firstInvalid.focus();
      return;
    }

    const name = form.elements.name.value.trim();
    submitBtn.classList.add('is-loading');
    submitBtn.textContent = '正在提交…';

    // 纯前端演示：模拟提交延时（接入后端时替换为 fetch 请求即可）
    window.setTimeout(() => {
      submitBtn.classList.remove('is-loading');
      submitBtn.innerHTML =
        '提交留言 <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      form.reset();
      showSuccess(name);
    }, 700);
  });

  /* ------------------------------------------------------------------
     10. 模态框：Esc 关闭 + 焦点圈定
  ------------------------------------------------------------------ */
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!projectModal.hidden) closeProject();
    if (!successModal.hidden) closeSuccess();
  });

  const trapFocus = (container, e) => {
    if (e.key !== 'Tab') return;
    const focusables = $$(
      'a[href], button:not([disabled]), input, textarea, [tabindex]:not([tabindex="-1"])',
      container
    ).filter((el) => el.offsetParent !== null);
    if (!focusables.length) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  projectModal.addEventListener('keydown', (e) => trapFocus(modalPanel, e));
  successModal.addEventListener('keydown', (e) => trapFocus($('.toast-panel'), e));

  /* ------------------------------------------------------------------
     11. 回到顶部
  ------------------------------------------------------------------ */
  toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });
})();
