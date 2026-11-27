/**
 * OAK & CRUMB · 本地默认内容（Local Default Content）
 * -----------------------------------------------------------------------------
 * 这里集中管理品牌名称、品牌介绍、导航、产品、门店、加盟政策、联系方式与全站图片。
 * 页面组件不写死任何文案；当 Sanity CMS 配置完成后，CMS 内容会在此基础上覆盖合并。
 *
 * 维护提示：
 * 1. 只想改文案 / 换图 → 直接改本文件即可，不需要碰任何页面组件。
 * 2. 需要非技术人员在线编辑 → 配置 Sanity（见 README），本文件会自动降级为兜底内容。
 * 3. 标注 TODO 的字段为占位信息，上线前请替换为真实资料。
 */

import { unsplash } from '../lib/images'
import type { SiteContent } from './types'

export const siteContent: SiteContent = {
  /* =========================================================================
     品牌基础信息
     ========================================================================= */
  brand: {
    nameEn: 'OAK & CRUMB',
    nameZh: '橡木街',
    slogan: {
      en: 'Leisure Moments, Every Day.',
      zh: '每天，都有一刻休闲时光。',
    },
    positioning: {
      en: 'An artisan bakery, coffee and chocolate brand inspired by Ireland.',
      zh: '源自爱尔兰的精品烘焙、咖啡与巧克力品牌。',
    },
    /** 占位字标，替换时直接覆盖 public/logo.svg 同名文件即可 */
    logo: '/logo.svg',
    /** 若把 public/logo.svg 换成含品牌文字的完整组合标识，把这里改为 true */
    logoIsLockup: true,
  },

  /* =========================================================================
     导航（菜单可直接增删改，页面路由会自动跟随）
     ========================================================================= */
  nav: [
    { id: 'home', path: '/', label: { en: 'HOME', zh: '首页' } },
    { id: 'story', path: '/our-story', label: { en: 'OUR STORY', zh: '品牌故事' } },
    { id: 'bakery', path: '/bakery', label: { en: 'BAKERY', zh: '精品烘焙' } },
    { id: 'coffee', path: '/coffee', label: { en: 'COFFEE', zh: '精品咖啡' } },
    { id: 'chocolate', path: '/chocolate', label: { en: 'CHOCOLATE', zh: '精品巧克力' } },
    { id: 'locations', path: '/locations', label: { en: 'LOCATIONS', zh: '品牌门店' } },
    { id: 'franchise', path: '/franchise', label: { en: 'FRANCHISE', zh: '加盟合作' } },
    { id: 'contact', path: '/contact', label: { en: 'CONTACT', zh: '联系我们' } },
  ],

  /* =========================================================================
     界面通用文案
     ========================================================================= */
  ui: {
    langName: { en: 'EN', zh: '中文' },
    langSwitchAria: { en: 'Switch language', zh: '切换语言' },
    menuAria: { en: 'Open menu', zh: '打开菜单' },
    closeAria: { en: 'Close', zh: '关闭' },
    exploreProducts: { en: 'EXPLORE OUR PRODUCTS', zh: '探索我们的产品' },
    franchiseWithUs: { en: 'FRANCHISE WITH US', zh: '品牌加盟合作' },
    learnMore: { en: 'Learn more', zh: '了解更多' },
    viewDetails: { en: 'View details', zh: '查看详情' },
    backToTop: { en: 'Back to top', zh: '回到顶部' },
    breadcrumbHome: { en: 'Home', zh: '首页' },
    conceptNote: { en: 'Concept store visual', zh: '品牌概念展示' },
    scrollHint: { en: 'Scroll to discover', zh: '向下浏览' },
  },

  /* =========================================================================
     首页
     ========================================================================= */
  home: {
    heroBadge: {
      en: 'From Ireland · Bakery · Coffee · Chocolate',
      zh: '源自爱尔兰 · 烘焙 · 咖啡 · 巧克力',
    },
    heroSubtitle: {
      en: 'Let the aroma of bread, the depth of coffee and the sweetness of chocolate settle gently into everyday life.',
      zh: '让面包的香气、咖啡的醇厚与巧克力的甜蜜，融入每个人的日常生活。',
    },
    heroImage: unsplash('1509440159596-0249088772ff', 1920, 68),
    heroAlt: {
      en: 'Rustic artisan bread cooling on a wooden bakery table',
      zh: '木质烘焙台面上刚出炉的手工面包',
    },

    philosophy: {
      eyebrow: { en: 'Our Philosophy', zh: '品牌理念' },
      title: {
        en: 'European living, made simple',
        zh: '把欧洲的生活美学，做成日常',
      },
      body: {
        en: 'One bakery, three crafts. We bring together fresh baking, specialty coffee and artisan chocolate so that a quiet, comfortable moment is always within reach — in the morning light, between meetings, or on a slow afternoon.',
        zh: '一间烘焙坊，三重手艺。我们把新鲜烘焙、精品咖啡与手工巧克力聚在同一张桌子上，让轻松、温馨、有品质的休闲时光，随时都在伸手可及的地方——清晨的第一缕光，两场会议之间，或是一个悠长的午后。',
      },
      image: unsplash('1554118811-1e0d58224f24', 1200, 72),
      alt: {
        en: 'Warm and inviting interior of a European style coffee shop',
        zh: '温暖舒适的欧式咖啡馆内景',
      },
      pillars: [
        {
          icon: 'wheat',
          title: { en: 'Bakery', zh: '精品烘焙' },
          desc: {
            en: 'Laminated doughs, long fermentation and a crust that speaks for itself.',
            zh: '手工折叠面团、长时间发酵，让外皮与香气替我们说话。',
          },
        },
        {
          icon: 'coffee',
          title: { en: 'Coffee', zh: '精品咖啡' },
          desc: {
            en: 'Selected beans, considered recipes and careful extraction every day.',
            zh: '精选咖啡豆、反复打磨的配方，以及每日稳定专业的萃取。',
          },
        },
        {
          icon: 'cocoa',
          title: { en: 'Chocolate', zh: '精品巧克力' },
          desc: {
            en: 'From a daily square to a gift box, crafted for both sharing and keeping.',
            zh: '从每天一小块到一份体面的礼盒，适合分享，也适合收藏。',
          },
        },
      ],
    },

    categories: {
      eyebrow: { en: 'Three Core Collections', zh: '三大核心产品' },
      title: { en: 'Bakery, coffee and chocolate', zh: '烘焙、咖啡与巧克力' },
      desc: {
        en: 'Three collections that belong together — each crafted with its own standards and its own rhythm.',
        zh: '三条相互成就的产品线，各自拥有独立的工艺标准与出品节奏。',
      },
      items: [
        {
          icon: 'croissant',
          name: { en: 'Artisan Bakery', zh: '精品烘焙' },
          desc: {
            en: 'Croissants, Danish pastries, cinnamon rolls, baguettes and ciabatta.',
            zh: '可颂、丹麦酥、肉桂卷、法棍与恰巴塔，每日新鲜出炉。',
          },
          path: '/bakery',
          image: unsplash('1555507036-ab1f4038808a', 900, 70),
          alt: {
            en: 'Tray of freshly baked golden croissants',
            zh: '烤盘上金黄色的新鲜可颂',
          },
        },
        {
          icon: 'coffee',
          name: { en: 'Specialty Coffee', zh: '精品咖啡' },
          desc: {
            en: 'Americano, latte, cappuccino, mocha and flat white, made to order.',
            zh: '美式、拿铁、卡布奇诺、摩卡与馥芮白，现点现做。',
          },
          path: '/coffee',
          image: unsplash('1495474472287-4d71bcdd2085', 900, 70),
          alt: {
            en: 'Cup of coffee with delicate latte art',
            zh: '带有精致拉花的咖啡',
          },
        },
        {
          icon: 'cocoa',
          name: { en: 'Artisan Chocolate', zh: '精品巧克力' },
          desc: {
            en: 'Handmade chocolates, truffles, bars, hot chocolate and gift boxes.',
            zh: '手工巧克力、松露巧克力、巧克力棒、热巧克力与精品礼盒。',
          },
          path: '/chocolate',
          image: unsplash('1511381939415-e44015466834', 900, 70),
          alt: {
            en: 'Pieces of handmade dark chocolate on a dark surface',
            zh: '深色台面上的手工黑巧克力',
          },
        },
      ],
    },

    showcaseTitle: { en: 'Made fresh, every single day', zh: '每天，都从新鲜开始' },
    showcaseDesc: {
      en: 'A selection from the bakery, the coffee bar and the chocolate counter.',
      zh: '来自烘焙房、咖啡吧与巧克力柜的精选呈现。',
    },

    quality: {
      eyebrow: { en: 'Quality Promise', zh: '品牌特色与品质理念' },
      title: { en: 'Simple standards, held without exception', zh: '朴素的标准，始终如一地执行' },
      desc: {
        en: 'Good taste is not an accident. It comes from a few standards that we refuse to bend.',
        zh: '好味道从来不是偶然，它来自几条我们坚持不让步的标准。',
      },
      items: [
        {
          icon: 'flame',
          title: { en: 'Freshly baked daily', zh: '每日新鲜烘焙' },
          desc: {
            en: 'Dough is prepared ahead and baked in batches throughout the day.',
            zh: '面团提前准备，分时段小批量出炉，尽量不留隔夜。',
          },
        },
        {
          icon: 'leaf',
          title: { en: 'Selected ingredients', zh: '精选原料' },
          desc: {
            en: 'Butter, flour and cocoa are chosen for flavour and texture, not for cost.',
            zh: '黄油、面粉与可可原料的选择，以风味与口感为先，而不是成本。',
          },
        },
        {
          icon: 'shield',
          title: { en: 'Consistent standards', zh: '标准化出品' },
          desc: {
            en: 'Recipes, weights and timings are standardised so every store tastes the same.',
            zh: '配方、克重与烘焙时间统一标准化，让每一家门店都保持一致风味。',
          },
        },
        {
          icon: 'heart',
          title: { en: 'A comfortable moment', zh: '舒适休闲体验' },
          desc: {
            en: 'Warm light, soft seating and a place to sit for five minutes or fifty.',
            zh: '温暖的灯光、舒服的座位，坐五分钟或五十分钟都很自在。',
          },
        },
      ],
    },

    lifestyle: {
      eyebrow: { en: 'The Cafe Life', zh: '咖啡馆生活场景' },
      title: { en: 'Somewhere to slow down', zh: '一个可以慢下来的地方' },
      desc: {
        en: 'Bread in the morning, coffee in the afternoon, chocolate on the way home.',
        zh: '早上带走一只面包，午后点一杯咖啡，回家路上再捎一块巧克力。',
      },
      images: [
        {
          image: unsplash('1445116572660-236099ec97a0', 1000, 70),
          alt: {
            en: 'Guests enjoying coffee at a warm bakery cafe table',
            zh: '顾客在温暖的咖啡馆里享用咖啡',
          },
        },
        {
          image: unsplash('1470337458703-46ad1756a187', 1000, 70),
          alt: {
            en: 'Coffee shop window with soft daylight',
            zh: '洒满柔和日光的咖啡馆橱窗',
          },
        },
        {
          image: unsplash('1501339847302-ac426a4a7cbb', 1000, 70),
          alt: {
            en: 'Barista working behind the coffee counter',
            zh: '咖啡师在吧台后专注制作咖啡',
          },
        },
      ],
    },

    franchiseTeaser: {
      eyebrow: { en: 'Franchise', zh: '连锁加盟' },
      title: { en: 'GROW WITH OAK & CRUMB', zh: '与橡木街一起，开启精品生活方式' },
      desc: {
        en: 'A brand built on three product lines, a standardised operating system and support that continues after opening day.',
        zh: '三条产品线、一套标准化运营体系，以及开业之后仍然持续的支持。',
      },
      points: [
        { en: 'Ireland inspired brand culture', zh: '源自爱尔兰的品牌文化' },
        { en: 'Bakery, coffee and chocolate in one store', zh: '烘焙、咖啡、巧克力三大产品组合' },
        { en: 'Standardised products and operations', zh: '标准化产品与运营体系' },
        { en: 'Training, sourcing and marketing support', zh: '培训、供应链与品牌营销支持' },
      ],
      cta: { en: 'See the franchise programme', zh: '查看加盟合作方案' },
    },
  },

  /* =========================================================================
     品牌故事
     ========================================================================= */
  story: {
    eyebrow: { en: 'Our Story', zh: '品牌故事' },
    title: { en: 'From Ireland, with a slower rhythm', zh: '源自爱尔兰的生活灵感' },
    intro: {
      en: 'OAK & CRUMB began with a simple wish: to carry the European habit of everyday leisure into the way people eat, drink and pause. Bread, coffee and chocolate are the three things we return to again and again.',
      zh: 'OAK & CRUMB 橡木街始于一个简单的愿望：把欧洲人日常里的那份闲适，带进我们吃、喝与停留的方式里。面包、咖啡与巧克力，是我们反复回到的三件事。',
    },
    heroImage: unsplash('1470071459604-3b5ec3a7fe05', 1920, 66),
    heroAlt: {
      en: 'Misty green landscape of the Irish countryside',
      zh: '晨雾中的爱尔兰乡野风光',
    },
    sections: [
      {
        title: { en: 'Where it began', zh: '品牌起源' },
        body: {
          en: 'The idea grew out of long walks, small town bakeries and the way a good cup of coffee can slow an afternoon down. We wanted to build the same feeling into a brand that could be shared with more people — starting with the three simplest things: fresh bread, carefully made coffee and honest chocolate.',
          zh: '这个想法来自乡间的散步、小镇上的面包房，以及一杯好咖啡能让整个下午慢下来的那种感觉。我们想把同样的感受做成一个能被更多人分享的品牌——从最简单的三件事开始：新鲜的面包、认真做的咖啡，和诚实的巧克力。',
        },
        image: unsplash('1449824913935-59a10b8d2000', 1100, 70),
        alt: {
          en: 'Quiet European street with historic shopfronts',
          zh: '安静整洁的欧洲街道与旧式店面',
        },
      },
      {
        title: { en: 'What the name means', zh: '品牌名称的含义' },
        body: {
          en: 'OAK stands for the oak: steady, unhurried and built to last. CRUMB stands for the small, everyday detail — the flake of a croissant crust, the last piece of a chocolate bar. Together they describe the brand we want to be: solid in craft, generous in small moments.',
          zh: 'OAK 取意橡木：沉稳、不急躁、经得起时间。CRUMB 指那些细小而日常的存在——可颂外皮掉落的一层酥屑，巧克力棒最后的一小块。两者合在一起，就是我们希望成为的品牌：工艺上扎实，在细小的时刻里慷慨。',
        },
        image: unsplash('1583337130417-3346a1be7dee', 1100, 70),
        alt: {
          en: 'Close up of a freshly scored sourdough loaf',
          zh: '新鲜割纹的手工面包特写',
        },
      },
      {
        title: { en: 'Product culture', zh: '产品文化' },
        body: {
          en: 'Three collections, one attitude. Bakery is about patience: dough that is given time instead of shortcuts. Coffee is about precision: recipes and extraction that stay the same every day. Chocolate is about generosity: something small enough for a weekday, special enough for a gift.',
          zh: '三条产品线，一种态度。烘焙关乎耐心：给面团时间，而不是走捷径。咖啡关乎精准：配方与萃取每天保持一致。巧克力关乎慷慨：小到足以属于普通工作日，好到足以作为一份礼物。',
        },
        image: unsplash('1511920170033-f8396924c348', 1100, 70),
        alt: {
          en: 'Coffee being poured into a cup on a cafe counter',
          zh: '咖啡馆吧台上正在注入的咖啡',
        },
      },
    ],
    values: [
      {
        icon: 'leaf',
        title: { en: 'Craft first', zh: '工艺优先' },
        desc: {
          en: 'We would rather make fewer things well than many things quickly.',
          zh: '宁愿把少数几件事做好，也不愿把很多事做得很快。',
        },
      },
      {
        icon: 'users',
        title: { en: 'Made for everyday', zh: '属于日常' },
        desc: {
          en: 'The brand is designed for regular visits, not special occasions only.',
          zh: '我们希望它属于日常的每一次光顾，而不只是特殊的日子。',
        },
      },
      {
        icon: 'shield',
        title: { en: 'Consistency', zh: '稳定一致' },
        desc: {
          en: 'The same recipe, the same standard, in every store and every shift.',
          zh: '同一份配方、同一套标准，在每一家门店、每一个班次都不打折。',
        },
      },
      {
        icon: 'sparkle',
        title: { en: 'Warm hospitality', zh: '温暖的待客之道' },
        desc: {
          en: 'Good products deserve an equally good welcome.',
          zh: '好的产品，值得配上一份同样好的欢迎。',
        },
      },
    ],
    vision: {
      title: { en: 'Where we are going', zh: '品牌未来愿景' },
      body: {
        en: 'We are building a brand that can grow without losing its pace: three collections that travel well, a standardised operating system that keeps quality stable, and spaces that stay warm even as they multiply. Growth matters, but it should never cost us the quiet hour that started all of this.',
        zh: '我们希望这个品牌能够长大，却不失去自己的节奏：三条便于复制的产品线，一套让品质保持稳定的标准化运营体系，以及即便不断增多也依然温暖的空间。增长当然重要，但不该以失去最初那个安静的午后为代价。',
      },
      image: unsplash('1506905925346-21bda4d32df4', 1400, 68),
      alt: {
        en: 'Calm coastal landscape at golden hour',
        zh: '黄昏时分宁静的海岸风光',
      },
    },
  },

  /* =========================================================================
     三条产品线的页面内容
     ========================================================================= */
  productPages: {
    bakery: {
      eyebrow: { en: 'The Bakery', zh: '精品烘焙' },
      title: { en: 'Laminated, proofed, baked', zh: '折叠、发酵、出炉' },
      intro: {
        en: 'Butter, flour, water and time. Our bakery works on long fermentation and careful lamination, so every piece arrives with a crisp shell and a soft, layered centre.',
        zh: '黄油、面粉、水与时间。我们坚持以长时间发酵与细致折叠完成每一件烘焙品，让外皮酥脆、内里层次柔软。',
      },
      highlights: [
        {
          icon: 'flame',
          title: { en: 'Freshly baked', zh: '新鲜烘焙' },
          desc: { en: 'Baked in batches from early morning.', zh: '从清晨开始，分批次现烤。' },
        },
        {
          icon: 'croissant',
          title: { en: 'Crisp crust', zh: '酥脆外皮' },
          desc: { en: 'A shell that shatters at the first bite.', zh: '一口下去就能听见酥脆的声音。' },
        },
        {
          icon: 'heart',
          title: { en: 'Rich butter aroma', zh: '浓郁黄油香气' },
          desc: { en: 'Real butter, folded through every layer.', zh: '真正的黄油，折进每一层。' },
        },
        {
          icon: 'sparkle',
          title: { en: 'Layered texture', zh: '丰富层次' },
          desc: { en: 'Honeycomb crumb from slow proofing.', zh: '缓慢发酵带来的蜂窝状组织。' },
        },
      ],
      feature: {
        eyebrow: { en: 'Baking Schedule', zh: '出炉节奏' },
        title: { en: 'FRESHLY BAKED DAILY', zh: '每日新鲜出炉' },
        desc: {
          en: 'We bake in small batches through the day instead of all at once, so there is almost always something coming out of the oven. Arrival times are arranged to match the rhythm of the day — please check with your local store for the current schedule.',
          zh: '我们选择分时段小批量烘烤，而不是一次性出炉，因此几乎任何时候到店，都有刚烤好的产品。出炉节奏按一天的生活节拍安排，具体时间以门店当日实际安排为准。',
        },
        image: unsplash('1509440159596-0249088772ff', 1200, 70),
        alt: {
          en: 'Baker taking fresh bread out of the oven',
          zh: '烘焙师从烤箱中取出新鲜面包',
        },
        points: [
          { en: 'Morning: croissants and Danish pastries', zh: '上午：可颂与丹麦酥' },
          { en: 'Midday: baguettes and ciabatta', zh: '中午：法棍与恰巴塔' },
          { en: 'Afternoon: cinnamon rolls and sandwiches', zh: '下午：肉桂卷与三明治' },
        ],
      },
      series: {
        title: { en: 'Dough families', zh: '面团家族' },
        desc: {
          en: 'Three dough families cover the whole counter — each one has its own fermenting and folding rules.',
          zh: '柜台上的所有产品，都来自三个面团家族——它们各自拥有独立的发酵与折叠规则。',
        },
        items: [
          {
            name: { en: 'Laminated dough', zh: '折叠酥皮面团' },
            desc: {
              en: 'Butter folded through the dough in layers, for croissants and Danish pastries.',
              zh: '将黄油反复折入面团，用于可颂与丹麦酥。',
            },
          },
          {
            name: { en: 'Lean bread dough', zh: '无油面包面团' },
            desc: {
              en: 'Flour, water, salt and yeast only, for baguettes and ciabatta.',
              zh: '只有面粉、水、盐与酵母，用于法棍与恰巴塔。',
            },
          },
          {
            name: { en: 'Enriched dough', zh: '加料甜面团' },
            desc: {
              en: 'Butter, milk and sugar for softer, sweeter bakes like cinnamon rolls.',
              zh: '加入黄油、牛奶与糖，做出肉桂卷这样柔软甜润的产品。',
            },
          },
        ],
      },
    },

    coffee: {
      eyebrow: { en: 'The Coffee Bar', zh: '精品咖啡' },
      title: { en: 'Selected beans, considered recipes', zh: '精选咖啡豆，反复打磨的配方' },
      intro: {
        en: 'We keep the coffee list short and the standards high. Beans are selected for balance, recipes are fixed so a cup tastes the same on any day, and every barista is trained before they pull a shot.',
        zh: '我们的咖啡单不长，但标准很高。咖啡豆以平衡感为挑选标准，配方固定下来，让任何一天喝到的味道都一致，每一位咖啡师也都要经过培训才会站上吧台。',
      },
      highlights: [
        {
          icon: 'leaf',
          title: { en: 'Selected beans', zh: '精选咖啡豆' },
          desc: { en: 'Chosen for balance and clean sweetness.', zh: '以平衡感与干净的甜感为挑选标准。' },
        },
        {
          icon: 'coffee',
          title: { en: 'Considered recipes', zh: '精品咖啡配方' },
          desc: { en: 'Fixed ratios, weights and timings.', zh: '固定粉水比、克重与萃取时间。' },
        },
        {
          icon: 'sparkle',
          title: { en: 'Professional craft', zh: '专业咖啡制作' },
          desc: { en: 'Trained baristas on calibrated equipment.', zh: '经过训练的咖啡师与每日校准的设备。' },
        },
        {
          icon: 'heart',
          title: { en: 'Delicate latte art', zh: '精致咖啡拉花' },
          desc: { en: 'A neat pattern, poured by hand.', zh: '手工完成、干净利落的拉花。' },
        },
        {
          icon: 'clock',
          title: { en: 'A comfortable moment', zh: '舒适咖啡体验' },
          desc: { en: 'Sit down, or take it with you.', zh: '可以坐下慢慢喝，也可以带走。' },
        },
      ],
      feature: {
        eyebrow: { en: 'House Coffee', zh: '品牌专属咖啡豆' },
        title: { en: 'Our house blend', zh: '品牌专属咖啡豆与特色咖啡系列' },
        desc: {
          en: 'Our house blend is built for milk drinks and filter alike: a medium-dark roast with cocoa and roasted nut notes, sweet enough to carry a latte and clean enough to drink alone.',
          zh: '品牌专属拼配兼顾奶咖与黑咖：中深烘焙，带有可可与烤坚果的香气，甜感足以撑起一杯拿铁，干净度也足以单独饮用。',
        },
        image: unsplash('1442512595331-e89e73853f31', 1200, 70),
        alt: {
          en: 'Roasted coffee beans close up',
          zh: '烘焙完成的咖啡豆特写',
        },
        points: [
          { en: 'Medium-dark roast profile', zh: '中深烘焙曲线' },
          { en: 'Cocoa and roasted nut notes', zh: '可可与烤坚果风味' },
          { en: 'Ground fresh for every order', zh: '每单现磨，不预先粉化' },
        ],
      },
      series: {
        title: { en: 'Taste directions', zh: '风味方向' },
        desc: {
          en: 'Whatever you choose from the list, it will sit in one of these three directions.',
          zh: '无论你选择咖啡单上的哪一款，风味都会落在以下三个方向之中。',
        },
        items: [
          {
            name: { en: 'Bright and fruity', zh: '明亮果酸' },
            desc: { en: 'Light roast, citrus and stone fruit.', zh: '浅烘焙，柑橘与核果调性。' },
          },
          {
            name: { en: 'Warm and nutty', zh: '醇厚坚果' },
            desc: { en: 'Our house profile, cocoa and almond.', zh: '品牌经典曲线，可可与杏仁风味。' },
          },
          {
            name: { en: 'Round and sweet', zh: '甜感可可' },
            desc: { en: 'Darker roast, caramel sweetness.', zh: '较深烘焙，焦糖般的甜感。' },
          },
        ],
      },
    },

    chocolate: {
      eyebrow: { en: 'The Chocolate Room', zh: '精品巧克力' },
      title: { en: 'A collection of its own', zh: '一个独立的巧克力系列' },
      intro: {
        en: 'Chocolate is not an accessory at OAK & CRUMB — it is a collection with its own counter, its own recipes and its own reasons. Made for a weekday square, a shared bar and a gift worth handing over.',
        zh: '在 OAK & CRUMB 橡木街，巧克力不是附属商品，而是一个拥有独立柜台、独立配方与独立理由的系列。它属于工作日的一小块，属于可以掰开分享的一整条，也属于一份拿得出手的礼物。',
      },
      highlights: [
        {
          icon: 'cocoa',
          title: { en: 'Cacao flavour', zh: '可可风味' },
          desc: { en: 'Built around the taste of cacao itself.', zh: '以可可本身的风味为核心。' },
        },
        {
          icon: 'sparkle',
          title: { en: 'Careful making', zh: '精致制作' },
          desc: { en: 'Tempered, moulded and finished by hand.', zh: '手工调温、入模与收尾。' },
        },
        {
          icon: 'leaf',
          title: { en: 'Range of flavours', zh: '多样化口味' },
          desc: { en: 'From 38% milk to 85% intense dark.', zh: '从 38% 牛奶到 85% 特浓黑巧。' },
        },
        {
          icon: 'box',
          title: { en: 'Gift boxes', zh: '精品礼盒' },
          desc: { en: 'Ready to give, easy to carry.', zh: '拿得出手，也方便携带。' },
        },
        {
          icon: 'heart',
          title: { en: 'Seasonal and everyday', zh: '节日礼品与日常分享' },
          desc: { en: 'For festivals, and for a normal Tuesday.', zh: '适合节日，也适合普通的周二。' },
        },
      ],
      feature: {
        eyebrow: { en: 'Chocolate Gifts', zh: '精品巧克力礼盒' },
        title: { en: 'Gift boxes worth handing over', zh: '一份值得送出的巧克力礼盒' },
        desc: {
          en: 'Chocolate gift boxes are put together by hand: a selection of truffles, bars and handmade pieces arranged in a dark chocolate and gold case, with room for a handwritten card.',
          zh: '巧克力礼盒由手工组合完成：松露、巧克力棒与手工巧克力在深棕与金色的礼盒中依次排列，并留出手写卡片的位置。',
        },
        image: unsplash('1541783245831-57d6fb0926d3', 1200, 70),
        alt: {
          en: 'Chocolate gift box with assorted pieces',
          zh: '装着多种巧克力的精品礼盒',
        },
        points: [
          { en: 'Hand assembled to order', zh: '按订单手工组合' },
          { en: 'Dark chocolate and gold packaging', zh: '深巧克力色与金色包装' },
          { en: 'Handwritten card available', zh: '可附手写卡片' },
        ],
      },
      series: {
        title: { en: 'Cacao intensity', zh: '可可浓度风味' },
        desc: {
          en: 'Three cacao levels cover most of what people reach for — from creamy to intense.',
          zh: '三个可可浓度即可覆盖大多数人的选择偏好——从顺滑奶香到浓烈可可。',
        },
        items: [
          {
            name: { en: '38% Milk', zh: '38% 牛奶巧克力' },
            desc: { en: 'Creamy, gentle, an easy everyday choice.', zh: '顺滑温和，日常最容易入口的选择。' },
          },
          {
            name: { en: '70% Dark', zh: '70% 黑巧克力' },
            desc: { en: 'Balanced bitterness with a long finish.', zh: '苦甜平衡，尾韵悠长。' },
          },
          {
            name: { en: '85% Intense', zh: '85% 特浓黑巧克力' },
            desc: { en: 'Deep cacao, low sweetness.', zh: '可可风味浓郁，甜度很低。' },
          },
        ],
      },
    },
  },

  /* =========================================================================
     产品列表（新增产品 = 在数组里加一项，页面自动渲染）
     ========================================================================= */
  products: [
    /* ---------- 精品烘焙 ---------- */
    {
      id: 'croissant',
      category: 'bakery',
      name: { en: 'Croissant', zh: '可颂' },
      tagline: { en: 'Laminated butter layers', zh: '层层折叠的黄油' },
      desc: {
        en: 'Folded by hand over several rounds and baked to a deep amber, with a crust that shatters and a soft honeycomb centre.',
        zh: '经过数轮手工折叠，烘烤至深琥珀色：外皮酥脆易碎，内里是柔软的蜂窝状组织。',
      },
      features: [
        { en: 'Freshly baked', zh: '新鲜烘焙' },
        { en: 'Crisp crust', zh: '酥脆外皮' },
        { en: 'Rich butter aroma', zh: '浓郁黄油香气' },
        { en: 'Layered texture', zh: '层次分明' },
      ],
      image: unsplash('1555507036-ab1f4038808a', 900, 70),
      alt: { en: 'Golden croissants on a baking tray', zh: '烤盘上金黄色的可颂' },
    },
    {
      id: 'danish',
      category: 'bakery',
      name: { en: 'Danish Pastry', zh: '丹麦酥' },
      tagline: { en: 'Laminated and filled', zh: '酥皮与馅料的组合' },
      desc: {
        en: 'The same laminated dough, folded into an open shape and finished with a light filling and a thin glaze.',
        zh: '同一款折叠酥皮面团，折成开放式造型，填入轻盈馅料并刷上一层薄薄的糖光。',
      },
      features: [
        { en: 'Freshly baked', zh: '新鲜烘焙' },
        { en: 'Crisp edges', zh: '边缘酥脆' },
        { en: 'Light filling', zh: '轻盈馅料' },
        { en: 'Balanced sweetness', zh: '甜度克制' },
      ],
      image: unsplash('1550583724-b2692b85b150', 900, 70),
      alt: { en: 'Danish pastries arranged on a display tray', zh: '陈列托盘上摆放整齐的丹麦酥' },
    },
    {
      id: 'cinnamon-roll',
      category: 'bakery',
      name: { en: 'Cinnamon Roll', zh: '肉桂卷' },
      tagline: { en: 'Soft, spiced, glazed', zh: '柔软、辛香、带糖霜' },
      desc: {
        en: 'An enriched dough rolled with cinnamon sugar, baked until soft and finished with a light glaze.',
        zh: '加料甜面团卷入肉桂糖，烘烤至柔软蓬松，最后淋上一层轻盈糖霜。',
      },
      features: [
        { en: 'Soft crumb', zh: '组织柔软' },
        { en: 'Warm cinnamon', zh: '温热肉桂香' },
        { en: 'Gentle glaze', zh: '轻盈糖霜' },
        { en: 'Best warm', zh: '温热时风味最佳' },
      ],
      image: unsplash('1568254183919-78a4f43a2877', 900, 70),
      alt: { en: 'Cinnamon rolls with glaze on a plate', zh: '盘中淋有糖霜的肉桂卷' },
    },
    {
      id: 'baguette',
      category: 'bakery',
      name: { en: 'Baguette', zh: '法棍' },
      tagline: { en: 'Four ingredients only', zh: '只有四种原料' },
      desc: {
        en: 'Flour, water, salt and yeast, given a long fermentation and baked hot for a thin, crackling crust.',
        zh: '面粉、水、盐与酵母，经过长时间发酵后高温烘烤，形成薄而脆响的外壳。',
      },
      features: [
        { en: 'Long fermentation', zh: '长时间发酵' },
        { en: 'Thin crisp shell', zh: '薄脆外壳' },
        { en: 'Open crumb', zh: '内部气孔舒展' },
        { en: 'Baked in the morning', zh: '每日上午出炉' },
      ],
      image: unsplash('1586444248902-2f64eddc13df', 900, 70),
      alt: { en: 'Fresh baguettes standing in a basket', zh: '藤篮中竖放的新鲜法棍' },
    },
    {
      id: 'ciabatta',
      category: 'bakery',
      name: { en: 'Ciabatta', zh: '恰巴塔' },
      tagline: { en: 'Wet dough, airy crumb', zh: '高水量面团，气孔丰盈' },
      desc: {
        en: 'A high hydration dough that is handled gently to keep the air in, giving a soft interior and a floury crust.',
        zh: '高含水量的面团，以轻柔手法保留气体，成品内部柔软，表面带一层薄薄的粉衣。',
      },
      features: [
        { en: 'High hydration', zh: '高含水量' },
        { en: 'Airy crumb', zh: '气孔丰盈' },
        { en: 'Slight chew', zh: '带有轻柔嚼劲' },
        { en: 'Good for sandwiches', zh: '适合做三明治' },
      ],
      image: unsplash('1583337130417-3346a1be7dee', 900, 70),
      alt: { en: 'Ciabatta loaves with a flour dusted crust', zh: '表面带粉衣的恰巴塔面包' },
    },
    {
      id: 'sandwich',
      category: 'bakery',
      name: { en: 'Artisan Sandwich', zh: '精品三明治' },
      tagline: { en: 'Made with our own bread', zh: '用自家面包现做' },
      desc: {
        en: 'Built on the bread we bake in store, filled simply and assembled when you order rather than sitting in a case.',
        zh: '以门店自烤面包为底，馅料保持简单，接单后现做，而不是长时间陈列在冷柜里。',
      },
      features: [
        { en: 'Our own bread', zh: '自家面包' },
        { en: 'Made to order', zh: '现点现做' },
        { en: 'Simple fillings', zh: '馅料干净' },
        { en: 'Easy to take away', zh: '方便外带' },
      ],
      image: unsplash('1528735602780-2552fd46c7af', 900, 70),
      alt: { en: 'Cut sandwich on artisan bread with fresh filling', zh: '切开的手工面包三明治与新鲜馅料' },
    },

    /* ---------- 精品咖啡 ---------- */
    {
      id: 'americano',
      category: 'coffee',
      name: { en: 'Americano', zh: '美式' },
      tagline: { en: 'Espresso, lengthened', zh: '浓缩加水的干净表达' },
      desc: {
        en: 'A double shot brought up to volume with hot water, keeping the cocoa and nut notes clean and bright.',
        zh: '双份浓缩以热水稀释至合适容量，保留干净明亮的可可与坚果调性。',
      },
      features: [
        { en: 'Double shot', zh: '双份浓缩' },
        { en: 'Clean finish', zh: '尾韵干净' },
        { en: 'No milk', zh: '不含牛奶' },
        { en: 'Available iced', zh: '可做冰饮' },
      ],
      image: unsplash('1509042239860-f550ce710b93', 900, 70),
      alt: { en: 'Cup of black americano coffee on a table', zh: '桌上的一杯黑咖啡美式' },
    },
    {
      id: 'latte',
      category: 'coffee',
      name: { en: 'Latte', zh: '拿铁' },
      tagline: { en: 'Silky milk, soft cocoa', zh: '细腻奶泡与柔和可可' },
      desc: {
        en: 'A shot of espresso with steamed milk poured in a thin, steady stream for a silky texture.',
        zh: '一份浓缩，配以细致蒸煮的牛奶，以细而稳定的水流注入，得到丝滑的口感。',
      },
      features: [
        { en: 'Silky microfoam', zh: '细腻奶泡' },
        { en: 'Balanced sweetness', zh: '甜感平衡' },
        { en: 'Latte art', zh: '可做拉花' },
        { en: 'Hot or iced', zh: '冷热皆可' },
      ],
      image: unsplash('1495474472287-4d71bcdd2085', 900, 70),
      alt: { en: 'Latte with delicate latte art in a cup', zh: '杯中带有精致拉花的拿铁' },
    },
    {
      id: 'cappuccino',
      category: 'coffee',
      name: { en: 'Cappuccino', zh: '卡布奇诺' },
      tagline: { en: 'Equal parts, thicker foam', zh: '比例均衡，奶泡更厚' },
      desc: {
        en: 'Equal parts espresso, steamed milk and a noticeably thicker layer of foam, dusted with cocoa if you like.',
        zh: '浓缩、蒸煮牛奶与明显更厚的一层奶泡各占三分之一，可按喜好撒上可可粉。',
      },
      features: [
        { en: 'Thicker foam', zh: '奶泡更厚' },
        { en: 'Classic ratio', zh: '经典比例' },
        { en: 'Optional cocoa dusting', zh: '可选可可粉' },
        { en: 'Best hot', zh: '建议热饮' },
      ],
      image: unsplash('1516315720917-231ef9acce48', 900, 70),
      alt: { en: 'Cappuccino with thick foam in a white cup', zh: '白色瓷杯中奶泡厚实的卡布奇诺' },
    },
    {
      id: 'mocha',
      category: 'coffee',
      name: { en: 'Mocha', zh: '摩卡' },
      tagline: { en: 'Coffee meets chocolate', zh: '咖啡与巧克力的交汇' },
      desc: {
        en: 'Espresso, steamed milk and our own chocolate, stirred together and finished with a light cocoa dusting.',
        zh: '浓缩、蒸煮牛奶与自家巧克力融合搅拌，最后撒上一层轻薄的可可粉。',
      },
      features: [
        { en: 'House chocolate', zh: '使用自家巧克力' },
        { en: 'Rich and warm', zh: '醇厚温润' },
        { en: 'Cocoa finish', zh: '可可收尾' },
        { en: 'A dessert in a cup', zh: '像一杯可饮用的甜品' },
      ],
      image: unsplash('1447933601403-0c6688de566e', 900, 70),
      alt: { en: 'Chocolate mocha coffee in a glass cup', zh: '玻璃杯中的巧克力摩卡咖啡' },
    },
    {
      id: 'flat-white',
      category: 'coffee',
      name: { en: 'Flat White', zh: '馥芮白' },
      tagline: { en: 'Smaller, stronger, smoother', zh: '更小杯、更浓郁、更顺滑' },
      desc: {
        en: 'A smaller cup with a higher coffee to milk ratio, poured with a thin layer of velvety microfoam.',
        zh: '杯量更小、咖啡与牛奶比例更高，表面是一层细腻如丝绒的薄奶泡。',
      },
      features: [
        { en: 'Stronger coffee note', zh: '咖啡风味更突出' },
        { en: 'Velvet microfoam', zh: '丝绒质感奶泡' },
        { en: 'Smaller serving', zh: '杯量更小' },
        { en: 'Barista favourite', zh: '咖啡师的心头好' },
      ],
      image: unsplash('1461023058943-07fcbe16d735', 900, 70),
      alt: { en: 'Flat white coffee with a small leaf pattern', zh: '带有小叶片图案的馥芮白' },
    },

    /* ---------- 精品巧克力 ---------- */
    {
      id: 'handmade-chocolate',
      category: 'chocolate',
      name: { en: 'Handmade Chocolate', zh: '手工巧克力' },
      tagline: { en: 'Tempered and moulded by hand', zh: '手工调温与入模' },
      desc: {
        en: 'Small batches tempered by hand for a clean snap and a glossy finish, in a range of cacao levels.',
        zh: '小批量手工调温，成就清脆的断裂感与光泽表面，覆盖多个可可浓度。',
      },
      features: [
        { en: 'Hand tempered', zh: '手工调温' },
        { en: 'Glossy finish', zh: '表面光亮' },
        { en: 'Clean snap', zh: '脆响的断面' },
        { en: 'Several cacao levels', zh: '多个可可浓度' },
      ],
      image: unsplash('1511381939415-e44015466834', 900, 70),
      alt: { en: 'Handmade chocolate pieces on a dark surface', zh: '深色台面上的手工巧克力块' },
    },
    {
      id: 'truffles',
      category: 'chocolate',
      name: { en: 'Chocolate Truffles', zh: '松露巧克力' },
      tagline: { en: 'Soft ganache centres', zh: '柔软甘纳许内芯' },
      desc: {
        en: 'A soft ganache centre rolled by hand and coated in cocoa or thin chocolate, kept small on purpose.',
        zh: '手工团制的柔软甘纳许内芯，外层裹上可可粉或薄巧克力，刻意做得小巧。',
      },
      features: [
        { en: 'Soft ganache', zh: '柔软甘纳许' },
        { en: 'Rolled by hand', zh: '手工团制' },
        { en: 'Cocoa dusted', zh: '裹可可粉' },
        { en: 'Best at room temperature', zh: '常温品尝风味最佳' },
      ],
      image: unsplash('1548907040-4baa42d10919', 900, 70),
      alt: { en: 'Chocolate truffles dusted with cocoa powder', zh: '裹着可可粉的松露巧克力' },
    },
    {
      id: 'chocolate-bars',
      category: 'chocolate',
      name: { en: 'Chocolate Bars', zh: '巧克力棒' },
      tagline: { en: 'Designed for sharing', zh: '为分享而设计' },
      desc: {
        en: 'Moulded bars that break into even squares, wrapped simply, in milk, dark and intense dark.',
        zh: '入模成型的巧克力棒，可整齐掰成小块，包装简洁，提供牛奶、黑巧与特浓黑巧。',
      },
      features: [
        { en: 'Even squares', zh: '规整的方块' },
        { en: 'Three cacao levels', zh: '三个可可浓度' },
        { en: 'Simple wrapping', zh: '简洁包装' },
        { en: 'Good for sharing', zh: '适合分享' },
      ],
      image: unsplash('1541783245831-57d6fb0926d3', 900, 70),
      alt: { en: 'Chocolate bar broken into squares', zh: '掰成小块的巧克力棒' },
    },
    {
      id: 'hot-chocolate',
      category: 'chocolate',
      name: { en: 'Hot Chocolate', zh: '热巧克力' },
      tagline: { en: 'Thick, warm, made with real chocolate', zh: '浓稠温热，用真巧克力调制' },
      desc: {
        en: 'Made by melting our own chocolate into steamed milk, so it drinks thick rather than sweet and thin.',
        zh: '把自家巧克力融化进蒸煮牛奶中调制，因此口感浓稠，而不是单薄的甜味饮品。',
      },
      features: [
        { en: 'Real chocolate base', zh: '真实巧克力底' },
        { en: 'Thick texture', zh: '口感浓稠' },
        { en: 'Not overly sweet', zh: '甜度克制' },
        { en: 'Warm and comforting', zh: '温暖治愈' },
      ],
      image: unsplash('1602351447937-745cb720612f', 900, 70),
      alt: { en: 'Cup of thick hot chocolate with cocoa dusting', zh: '撒有可可粉的一杯浓稠热巧克力' },
    },
    {
      id: 'gift-boxes',
      category: 'chocolate',
      name: { en: 'Chocolate Gift Boxes', zh: '精品巧克力礼盒' },
      tagline: { en: 'Assembled by hand, ready to give', zh: '手工组合，直接可送' },
      desc: {
        en: 'A hand assembled selection of truffles, bars and handmade pieces in a dark chocolate and gold case.',
        zh: '由手工挑选组合的松露、巧克力棒与手工巧克力，装入深巧克力色与金色的礼盒中。',
      },
      features: [
        { en: 'Hand assembled', zh: '手工组合' },
        { en: 'Dark and gold packaging', zh: '深棕配金色包装' },
        { en: 'Handwritten card option', zh: '可选手写卡片' },
        { en: 'For festivals and everydays', zh: '节日与日常都合适' },
      ],
      image: unsplash('1606311603419-bf10a3af0a56', 900, 70),
      alt: { en: 'Open chocolate gift box with assorted chocolates', zh: '摆满多种巧克力的打开礼盒' },
    },
  ],

  /* =========================================================================
     品牌门店（当前均标注为概念门店，非实际营业门店）
     ========================================================================= */
  locations: {
    eyebrow: { en: 'Locations', zh: '品牌门店' },
    title: { en: 'Our concept stores', zh: '品牌概念门店展示' },
    intro: {
      en: 'The spaces below illustrate how an OAK & CRUMB store is meant to feel: a bakery counter at the front, a coffee bar you can watch, and a chocolate room you will want to linger in.',
      zh: '以下空间呈现的是 OAK & CRUMB 橡木街希望带给人的感受：前方是烘焙柜台，中间是能看见咖啡师操作的吧台，旁边则是一个让人愿意多停留一会的巧克力区。',
    },
    disclaimer: {
      en: 'All stores shown are brand concept visuals for presentation purposes and are not operational addresses. Please contact us for confirmed locations.',
      zh: '以下内容均为品牌概念展示，用于呈现门店形象，并非实际营业门店或真实地址。具体门店信息请与我们直接联系确认。',
    },
    conceptBadge: { en: 'Concept Store', zh: '品牌概念店' },
    scenes: [
      {
        image: unsplash('1501339847302-ac426a4a7cbb', 900, 70),
        alt: { en: 'Store front with large windows and warm lighting', zh: '拥有大面积玻璃与暖光照明概念门店外观' },
      },
      {
        image: unsplash('1521017432531-fbd92d768814', 900, 70),
        alt: { en: 'Interior seating area of a bakery cafe', zh: '烘焙咖啡馆的室内座位区' },
      },
      {
        image: unsplash('1550583724-b2692b85b150', 900, 70),
        alt: { en: 'Product display counter with pastries', zh: '摆放烘焙产品的陈列柜台' },
      },
      {
        image: unsplash('1447933601403-0c6688de566e', 900, 70),
        alt: { en: 'Coffee preparation area with espresso machine', zh: '配备咖啡机的咖啡制作区域' },
      },
      {
        image: unsplash('1445116572660-236099ec97a0', 900, 70),
        alt: { en: 'Guests relaxing with coffee and pastries', zh: '顾客一边喝咖啡一边享用烘焙食品' },
      },
      {
        image: unsplash('1517248135467-4c7edcad34c4', 900, 70),
        alt: { en: 'Long communal table in a warm cafe', zh: '温暖咖啡馆中的长条共享桌' },
      },
    ],
    concepts: [
      {
        id: 'concept-flagship',
        name: { en: 'Flagship Bakery & Cafe', zh: '城市旗舰店' },
        city: { en: 'Concept · City Centre', zh: '概念展示 · 城市核心区' },
        storeType: { en: 'Standard bakery and coffee store', zh: '标准咖啡烘焙店' },
        image: unsplash('1554118811-1e0d58224f24', 1000, 70),
        alt: { en: 'Spacious bakery cafe interior with seating', zh: '空间开阔、设有座位的烘焙咖啡馆内景' },
        address: { en: 'To be announced', zh: '待公布' },
        phone: { en: 'To be announced', zh: '待公布' },
        hours: { en: '08:00 – 21:00 (example)', zh: '08:00 – 21:00（示例）' },
        highlights: [
          { en: 'Open baking counter', zh: '开放式烘焙柜台' },
          { en: 'Full coffee bar', zh: '完整咖啡吧台' },
          { en: 'Chocolate display room', zh: '巧克力陈列区' },
        ],
      },
      {
        id: 'concept-community',
        name: { en: 'Neighbourhood Store', zh: '精品社区店' },
        city: { en: 'Concept · Residential Quarter', zh: '概念展示 · 社区街区' },
        storeType: { en: 'Boutique community store', zh: '精品社区店' },
        image: unsplash('1525610553991-2bede1a236e2', 1000, 70),
        alt: { en: 'Small cosy cafe with wooden interior', zh: '木质内饰、紧凑温馨的小型咖啡馆' },
        address: { en: 'To be announced', zh: '待公布' },
        phone: { en: 'To be announced', zh: '待公布' },
        hours: { en: '07:30 – 20:00 (example)', zh: '07:30 – 20:00（示例）' },
        highlights: [
          { en: 'Compact layout', zh: '紧凑布局' },
          { en: 'Take away focus', zh: '以外带为主' },
          { en: 'Daily fresh delivery', zh: '每日新鲜配送' },
        ],
      },
      {
        id: 'concept-mall',
        name: { en: 'Mall Store', zh: '商业中心店' },
        city: { en: 'Concept · Shopping District', zh: '概念展示 · 商业中心' },
        storeType: { en: 'Shopping centre store', zh: '商业中心店' },
        image: unsplash('1559925393-8be0ec4767c8', 1000, 70),
        alt: { en: 'Modern cafe seating in a bright commercial space', zh: '明亮商业空间中现代风格的咖啡馆座位区' },
        address: { en: 'To be announced', zh: '待公布' },
        phone: { en: 'To be announced', zh: '待公布' },
        hours: { en: '10:00 – 22:00 (example)', zh: '10:00 – 22:00（示例）' },
        highlights: [
          { en: 'High footfall format', zh: '适配高客流场景' },
          { en: 'Gift box counter', zh: '礼盒专柜' },
          { en: 'Fast service flow', zh: '快速出餐动线' },
        ],
      },
      {
        id: 'concept-roastery',
        name: { en: 'Coffee & Chocolate Corner', zh: '咖啡与巧克力角' },
        city: { en: 'Concept · Culture Street', zh: '概念展示 · 文化街区' },
        storeType: { en: 'Flexible cooperation format', zh: '其他适合的合作形式' },
        image: unsplash('1470337458703-46ad1756a187', 1000, 70),
        alt: { en: 'Cafe corner with window bar seating', zh: '设有靠窗吧台座位的咖啡馆一角' },
        address: { en: 'To be announced', zh: '待公布' },
        phone: { en: 'To be announced', zh: '待公布' },
        hours: { en: '09:00 – 21:30 (example)', zh: '09:00 – 21:30（示例）' },
        highlights: [
          { en: 'Coffee and chocolate only', zh: '专注咖啡与巧克力' },
          { en: 'Small footprint', zh: '面积需求小' },
          { en: 'Good for shared spaces', zh: '适合共享空间' },
        ],
      },
    ],
  },

  /* =========================================================================
     连锁加盟
     ========================================================================= */
  franchise: {
    eyebrow: { en: 'Franchise', zh: '连锁加盟' },
    title: { en: 'GROW WITH OAK & CRUMB', zh: '与橡木街一起，开启精品生活方式' },
    subtitle: {
      en: 'Bakery, coffee and chocolate under one brand — with a system built to repeat well.',
      zh: '把烘焙、咖啡与巧克力放在同一个品牌之下，并配上一套便于稳定复制的体系。',
    },
    intro: {
      en: 'We are looking for partners who care about the details: how a croissant should shatter, how a latte should be poured, and how a store should feel at 8am and again at 8pm. If that sounds like you, let us talk.',
      zh: '我们在寻找同样在意细节的合作伙伴：可颂该怎样脆，拿铁该怎样注入，以及一家门店在早八点与晚八点分别该是什么样子。如果这听起来像你，我们可以聊聊。',
    },
    heroImage: unsplash('1554118811-1e0d58224f24', 1920, 66),
    heroAlt: {
      en: 'Warm bakery cafe prepared for opening',
      zh: '为营业做好准备的温暖烘焙咖啡馆',
    },
    advantages: [
      {
        icon: 'leaf',
        title: { en: 'Ireland inspired culture', zh: '爱尔兰品牌文化与欧洲生活美学' },
        desc: {
          en: 'A brand story rooted in European everyday leisure, not in trends.',
          zh: '以欧洲日常休闲为底色的品牌故事，而不是追逐流行。',
        },
      },
      {
        icon: 'wheat',
        title: { en: 'Three product lines', zh: '烘焙、咖啡、巧克力三大产品组合' },
        desc: {
          en: 'Bakery, coffee and chocolate support each other across the whole day.',
          zh: '烘焙、咖啡与巧克力相互带动，覆盖全天的消费场景。',
        },
      },
      {
        icon: 'sparkle',
        title: { en: 'Diversified model', zh: '多元化产品经营模式' },
        desc: {
          en: 'Morning take away, afternoon coffee, evening dessert and gifting.',
          zh: '早晨外带、午后咖啡、晚间甜品与礼赠并行。',
        },
      },
      {
        icon: 'shield',
        title: { en: 'Standardised system', zh: '标准化产品与运营体系' },
        desc: {
          en: 'Fixed recipes, gram weights, timings and service standards.',
          zh: '固定配方、克重、时间与门店服务标准。',
        },
      },
      {
        icon: 'box',
        title: { en: 'Brand and store design', zh: '品牌形象及门店设计支持' },
        desc: {
          en: 'Brand assets, store layout guidance and visual standards.',
          zh: '品牌资产、门店布局指引与视觉规范支持。',
        },
      },
      {
        icon: 'users',
        title: { en: 'R&D and training', zh: '产品研发与培训支持' },
        desc: {
          en: 'Product development plus barista and baker training programmes.',
          zh: '持续的产品研发，以及咖啡师与烘焙师培训体系。',
        },
      },
      {
        icon: 'truck',
        title: { en: 'Supply chain support', zh: '供应链及产品采购支持' },
        desc: {
          en: 'Centralised sourcing for key ingredients and packaging.',
          zh: '关键原料与包装物料的集中采购支持。',
        },
      },
      {
        icon: 'chat',
        title: { en: 'Marketing support', zh: '品牌营销与市场推广支持' },
        desc: {
          en: 'Campaign toolkits, seasonal product launches and launch support.',
          zh: '营销物料、季节新品企划与开业推广支持。',
        },
      },
    ],
    steps: [
      {
        title: { en: 'Step 1 · Get to know the brand', zh: '第一步：了解品牌' },
        desc: {
          en: 'Read our story, product lines and store formats to see if we are a good fit.',
          zh: '通过官网与公开资料了解橡木街的品牌故事、产品线与门店形式，判断是否契合。',
        },
      },
      {
        title: { en: 'Step 2 · Reach out to us', zh: '第二步：主动联系品牌方' },
        desc: {
          en: 'Contact us directly by email, phone or WeChat — our franchise team will respond.',
          zh: '通过邮箱、电话或微信直接联系我们，加盟团队会与您对接。',
        },
      },
      {
        title: { en: 'Step 3 · Brand briefing', zh: '第三步：品牌介绍及商务洽谈' },
        desc: {
          en: 'A walkthrough of the brand, product lines and cooperation terms.',
          zh: '介绍品牌、产品线与合作条款，就商务条件进行沟通。',
        },
      },
      {
        title: { en: 'Step 4 · Site visit', zh: '第四步：实地考察' },
        desc: {
          en: 'Visiting an operating format or concept store, both ways.',
          zh: '双方实地考察已运营门店或概念门店，互相了解。',
        },
      },
      {
        title: { en: 'Step 5 · Agreement', zh: '第五步：签订合作协议' },
        desc: {
          en: 'Territory, format and responsibilities are set out in writing.',
          zh: '明确合作区域、门店形式与双方责任，签署正式协议。',
        },
      },
      {
        title: { en: 'Step 6 · Site and fit out', zh: '第六步：门店选址及装修' },
        desc: {
          en: 'Site selection support followed by store design and fit out.',
          zh: '协助选址评估，随后进行门店设计与装修落地。',
        },
      },
      {
        title: { en: 'Step 7 · Training', zh: '第七步：人员培训及开业准备' },
        desc: {
          en: 'Product, equipment and service training before opening.',
          zh: '完成产品、设备与门店服务培训，做好开业准备。',
        },
      },
      {
        title: { en: 'Step 8 · Opening', zh: '第八步：正式开业及后续运营支持' },
        desc: {
          en: 'Launch support, then ongoing operations and product support.',
          zh: '开业支持之后，持续提供运营与产品层面的支持。',
        },
      },
    ],
    models: [
      {
        name: { en: 'Standard Bakery & Coffee Store', zh: '标准咖啡烘焙店' },
        desc: {
          en: 'Bakery counter, full coffee bar and seated area — the complete brand experience.',
          zh: '烘焙柜台、完整咖啡吧台与座位区，呈现最完整的品牌体验。',
        },
        image: unsplash('1554118811-1e0d58224f24', 900, 70),
        alt: { en: 'Full scale bakery and coffee store interior', zh: '标准咖啡烘焙店的完整店内空间' },
      },
      {
        name: { en: 'Boutique Community Store', zh: '精品社区店' },
        desc: {
          en: 'A smaller footprint for residential areas, focused on daily fresh and take away.',
          zh: '面积更紧凑，适合社区场景，以日常新鲜与外带为主。',
        },
        image: unsplash('1525610553991-2bede1a236e2', 900, 70),
        alt: { en: 'Compact community bakery cafe', zh: '面积紧凑的社区烘焙咖啡馆' },
      },
      {
        name: { en: 'Shopping Centre Store', zh: '商业中心店' },
        desc: {
          en: 'High footfall layout with fast service flow and a gift box counter.',
          zh: '适配高客流的布局，出餐动线更快，并设置礼盒专柜。',
        },
        image: unsplash('1559925393-8be0ec4767c8', 900, 70),
        alt: { en: 'Cafe in a bright shopping centre', zh: '明亮商业中心内的咖啡馆' },
      },
      {
        name: { en: 'Other Formats', zh: '其他适合的合作形式' },
        desc: {
          en: 'Coffee and chocolate corners, shared spaces and other formats — tell us your idea.',
          zh: '咖啡与巧克力角、共享空间等灵活形式，欢迎说明你的想法。',
        },
        image: unsplash('1470337458703-46ad1756a187', 900, 70),
        alt: { en: 'Small coffee corner with window seating', zh: '带靠窗座位的小型咖啡角' },
      },
    ],
    contact: {
      eyebrow: { en: 'Contact us', zh: '联系我们' },
      title: { en: 'Start a conversation with us', zh: '欢迎与我们取得联系' },
      desc: {
        en: 'We do not collect personal information through this website. If you are interested in cooperation, please contact us directly using the details below, and our franchise team will get back to you.',
        zh: '本网站不收集任何个人信息。如您有合作意向，请通过以下方式直接联系我们，加盟团队将与您对接。',
      },
      note: {
        en: 'Investment ranges and store formats are for initial discussion only and do not constitute an offer. Final terms are agreed between both parties.',
        zh: '投资区间与门店形式仅用于初步沟通参考，不构成任何要约，最终条款以双方洽谈结果为准。',
      },
    },
  },

  /* =========================================================================
     联系我们
     -------------------------------------------------------------------------
     联系方式统一在此管理：留空字符串即显示占位符，不显示虚构号码；
     填写真实信息后，页面会自动展示并启用对应按钮。
     ========================================================================= */
  contact: {
    eyebrow: { en: 'Contact', zh: '联系我们' },
    title: { en: 'Business and franchise enquiries', zh: '商务合作与加盟咨询' },
    intro: {
      en: 'Whether you are looking for a business partnership, franchise information, or simply want to know where to find our bread — we are happy to hear from you.',
      zh: '无论您是想洽谈商务合作、了解加盟信息，还是单纯想知道在哪里能买到我们的面包，都欢迎与我们联系。',
    },
    image: unsplash('1445116572660-236099ec97a0', 1200, 70),
    alt: {
      en: 'Table set with coffee and pastries in a cafe',
      zh: '咖啡馆里摆放着咖啡与烘焙食品的桌面',
    },

    /** ★ 联系方式：留空字符串 = 显示占位符，不显示虚构号码 */
    channels: {
      email: '',
      phone: '',
      wechat: '',
      qq: '',
    },
    /** 联系方式标签 */
    labels: {
      email: { en: 'oakcrumb@outlook.com', zh: 'oakcrumb@outlook.com' },
      phone: { en: '+353 858160272', zh: '+353 858160272' },
      wechat: { en: 'OAKCRUMB', zh: 'OAKCRUMB' },
      qq: { en: '959587409', zh: '959587409' },
    },
    /** 占位符（对应渠道为空时显示） */
    placeholders: {
      email: { en: '[email]', zh: '[邮箱]' },
      phone: { en: '[phone]', zh: '[电话]' },
      wechat: { en: '[WeChat]', zh: '[微信号]' },
      qq: { en: '[QQ ]', zh: '[QQ号]' },
    },
    /** 按钮文案 */
    actions: {
      email: { en: 'Send email', zh: '发送邮件' },
      phone: { en: 'Call now', zh: '拨打电话' },
      copy: { en: 'Copy', zh: '复制' },
      copied: { en: 'Copied', zh: '已复制' },
    },

    socials: [
      { label: 'WeChat', href: '#', icon: 'chat' },
      { label: 'Weibo', href: '#', icon: 'sparkle' },
      { label: 'Xiaohongshu', href: '#', icon: 'heart' },
    ],

    sectionTitle: { en: 'Contact details', zh: '联系方式' },
    sectionDesc: {
      en: 'We do not collect personal information through this website. Please contact us directly using the details below.',
      zh: '本网站不收集任何个人信息，请通过以下方式直接联系我们。',
    },
  },

  /* =========================================================================
     页脚
     ========================================================================= */
  footer: {
    aboutTitle: { en: 'About', zh: '关于我们' },
    linksTitle: { en: 'Explore', zh: '网站导航' },
    contactTitle: { en: 'Contact', zh: '联系方式' },
    country: { en: 'Brand origin: Ireland', zh: '品牌源自：爱尔兰' },
    rights: { en: 'All rights reserved.', zh: '保留所有权利。' },
    disclaimer: {
      en: 'Store visuals on this website are brand concept presentations and are not operational addresses.',
      zh: '本站门店图片均为品牌概念展示，非实际营业门店地址。',
    },
  },
}
