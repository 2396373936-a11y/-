const content = {
  zh: {
    documentTitle: "潘宇辰 | 数据分析与 AI 应用方向求职者",
    langLabel: "EN",
    name: "潘宇辰",
    role: "数据分析与 AI 应用方向求职者",
    headline: "潘宇辰，把数据、AI 与执行力落到真实任务里。",
    intro:
      "数据科学与大数据技术本科背景，正在以 Python、数据分析、机器学习和 AI 工具实践，积累可展示的项目作品。",
    primaryCta: "查看项目",
    secondaryCta: "联系我",
    location: "贵州 · 贵阳",
    availability: "目标方向：数据分析师 / 大数据技术员",
    navHome: "首页",
    navAbout: "关于",
    navProjects: "项目",
    navSkills: "技能",
    navExperience: "经历",
    navPlan: "计划",
    navContact: "联系",
    heroStats: [
      { value: "2025", label: "本科毕业" },
      { value: "6", label: "可整理项目方向" },
      { value: "Data / AI", label: "求职主线" }
    ],
    aboutKicker: "关于",
    aboutTitle: "从数据科学出发，走向真实问题的解决现场",
    aboutBody:
      "我是一名数据科学与大数据技术专业本科毕业生，关注数据处理、AI 应用、自然语言处理、图像识别和工程化实践。现阶段以应届生身份求职，也在持续整理课程项目、AI 应用 MVP 和数据分析练习，让能力从学习记录变成可展示的作品。",
    facts: [
      { label: "学历", value: "本科" },
      { label: "学校", value: "北京理工大学珠海学院" },
      { label: "专业", value: "数据科学与大数据技术" },
      { label: "教育时间", value: "2021.09 - 2025.06" },
      { label: "所在地", value: "贵州" },
      { label: "求职方向", value: "数据分析师 / 大数据技术员" }
    ],
    projectsKicker: "项目",
    projectsTitle: "把课程、练习和 MVP 整理成可以被看见的作品",
    projects: [
      {
        type: "CV / 深度学习",
        title: "YOLOv8 垃圾分类系统",
        summary:
          "基于 Ultralytics YOLOv8 搭建四类垃圾图像分类系统，完成训练、验证、混淆矩阵与课程论文分析。",
        result: "Top-1 准确率约 87.9%，论文摘要记录系统准确率约 86.2%。",
        tags: ["YOLOv8", "PyTorch", "图像分类", "模型训练"]
      },
      {
        type: "AI 应用 MVP",
        title: "AI 电话客服 / 面包店下单",
        summary:
          "使用 Python 标准库搭建本地 AI 电话客服 MVP，将自然语言接单拆成状态机、订单 API 和后台来电模拟。",
        result: "实现菜单查询、库存过滤、订单草稿、确认下单、人工兜底和通话记录保存。",
        tags: ["Python", "HTTP API", "SQLite", "Agent 流程"]
      },
      {
        type: "NLP",
        title: "文本向量化方法比较",
        summary:
          "在自然语言处理课程中比较词袋模型、Word2Vec 与 BERT，并使用 Python 示例演示文本分类流程。",
        result: "覆盖传统词频特征、词向量和预训练 Transformer 的基本思路。",
        tags: ["NLP", "BERT", "Word2Vec", "Transformers"]
      },
      {
        type: "数据分析",
        title: "信用卡欺诈识别 / IsolationForest",
        summary:
          "基于信用卡交易数据进行异常检测练习，使用 Pandas 做字段分析，并用 IsolationForest 识别异常交易。",
        result: "理解无监督异常检测在金融风控场景中的基本流程。",
        tags: ["Pandas", "Scikit-learn", "异常检测", "金融数据"]
      },
      {
        type: "前端 / 小程序",
        title: "微信小程序资料填写练习",
        summary:
          "完成登录跳转与多步骤资料填写页面，包含 MBTI、目标、兴趣标签和自我介绍等交互逻辑。",
        result: "练习表单流程、状态切换和移动端页面组织。",
        tags: ["微信小程序", "JavaScript", "表单交互", "前端"]
      },
      {
        type: "图像处理",
        title: "OpenCV 边缘检测 Notebook",
        summary:
          "系统整理一阶/二阶导数、Prewitt、Sobel、Laplacian 等边缘检测基础，并用 Notebook 演示。",
        result: "把图像边界、高频信息和卷积核响应整理成可复习的学习材料。",
        tags: ["OpenCV", "NumPy", "Matplotlib", "Sobel"]
      }
    ],
    skillsKicker: "技能",
    skillsTitle: "技能不是罗列名词，而是和项目证据放在一起",
    skillGroups: [
      {
        name: "Data",
        evidence: "信用卡异常检测、字段分析、报表与数据清洗方向",
        items: ["Pandas", "Excel", "Tableau", "数据清洗", "异常检测", "数据可视化"]
      },
      {
        name: "ML / AI",
        evidence: "IsolationForest、深度学习基础、AI 工具辅助开发",
        items: ["Scikit-learn", "IsolationForest", "深度学习基础", "AI 工具", "模型评估"]
      },
      {
        name: "CV / Image",
        evidence: "YOLOv8 垃圾分类、OpenCV 边缘检测 Notebook",
        items: ["YOLOv8", "PyTorch", "OpenCV", "图像分类", "混淆矩阵", "Sobel / Laplacian"]
      },
      {
        name: "NLP",
        evidence: "文本向量化方法比较与文本分类流程",
        items: ["Bag of Words", "Word2Vec", "BERT", "Transformers", "文本分类"]
      },
      {
        name: "Development",
        evidence: "AI 客服 MVP、Web 后台、微信小程序练习",
        items: ["Python", "JavaScript", "SQLite", "HTTP API", "微信小程序"]
      },
      {
        name: "Work Style",
        evidence: "实习执行、学生会沟通、任务拆解与反馈调整",
        items: ["沟通", "执行", "反馈", "学习能力", "进度同步"]
      }
    ],
    experienceKicker: "经历",
    experienceTitle: "沟通、执行和反馈，是应届生最先能交付的可靠性",
    experiences: [
      {
        period: "2023.07 - 2023.08",
        role: "工程描图员",
        org: "贵州晶炜恒环境工程有限公司 · 工程部",
        body:
          "遵守部门制度，按时完成描图相关任务；遇到问题主动请教并接受修改建议，在时间要求下推进交付。"
      },
      {
        period: "本科期间",
        role: "学生会经历",
        org: "两年组织与沟通实践",
        body:
          "参与任务分工、活动协作、进度同步和突发问题处理，积累沟通、协调与责任意识。"
      }
    ],
    planKicker: "计划",
    planTitle: "入职后的 30 / 60 / 90 天成长节奏",
    growthPlan: [
      {
        phase: "30 天",
        title: "熟悉业务和工具规范",
        body: "理解岗位数据来源、字段口径、报表规则和团队协作方式，先把基础执行做稳。"
      },
      {
        phase: "60 天",
        title: "参与数据处理和报表维护",
        body: "参与数据清洗、统计整理、可视化和报表维护，形成稳定可复用的操作流程。"
      },
      {
        phase: "90 天",
        title: "独立承担小型分析任务",
        body: "尝试独立完成小型分析需求，输出结论、问题记录和后续优化建议。"
      }
    ],
    moreKicker: "更多",
    moreTitle: "技术之外，也保留表达、审美和生活感",
    moreAbout: [
      { title: "证书与兴趣", body: "绘画九级、钢琴四级；喜欢绘画、电子游戏和电影。" },
      { title: "语言与沟通", body: "普通话、贵州话、英语基础；性格 ENFJ，乐于沟通和接受反馈。" },
      { title: "创作痕迹", body: "B 站昵称“雪辰雪辰雪”，保留视频创作和内容表达的兴趣入口。" }
    ],
    contactKicker: "联系",
    contactTitle: "欢迎联系我，了解更多学习经历与求职意向。",
    links: [
      { label: "手机", note: "18685384884", href: "tel:18685384884", icon: "TEL" },
      { label: "Email", note: "2396373936@qq.com", href: "mailto:2396373936@qq.com", icon: "@" },
      {
        label: "B站",
        note: "雪辰雪辰雪",
        href: "https://space.bilibili.com/20182795?spm_id_from=333.1007.0.0",
        icon: "B"
      }
    ],
    footerText: "© 2026 潘宇辰。持续学习，持续更新。"
  },
  en: {
    documentTitle: "Panyu Chen | Data Analysis and AI Application Candidate",
    langLabel: "中",
    name: "Panyu Chen",
    role: "Data Analysis and AI Application Candidate",
    headline: "Panyu Chen, bringing data, AI, and execution into real tasks.",
    intro:
      "A Data Science and Big Data Technology graduate building visible work through Python, data analysis, machine learning, and AI-assisted practice.",
    primaryCta: "View Projects",
    secondaryCta: "Contact",
    location: "Guizhou, China",
    availability: "Target roles: Data Analyst / Big Data Technician",
    navHome: "Home",
    navAbout: "About",
    navProjects: "Projects",
    navSkills: "Skills",
    navExperience: "Experience",
    navPlan: "Plan",
    navContact: "Contact",
    heroStats: [
      { value: "2025", label: "Bachelor graduate" },
      { value: "6", label: "Project directions" },
      { value: "Data / AI", label: "Career focus" }
    ],
    aboutKicker: "About",
    aboutTitle: "From data science foundations to practical problem solving",
    aboutBody:
      "I am a Data Science and Big Data Technology graduate focused on data processing, AI applications, NLP, image recognition, and practical development. As a fresh graduate, I am organizing coursework, AI MVPs, and data analysis exercises into visible portfolio work.",
    facts: [
      { label: "Degree", value: "Bachelor" },
      { label: "University", value: "Beijing Institute of Technology, Zhuhai" },
      { label: "Major", value: "Data Science and Big Data Technology" },
      { label: "Education", value: "2021.09 - 2025.06" },
      { label: "Location", value: "Guizhou, China" },
      { label: "Target", value: "Data Analyst / Big Data Technician" }
    ],
    projectsKicker: "Projects",
    projectsTitle: "Turning coursework, exercises, and MVPs into visible work",
    projects: [
      {
        type: "CV / Deep Learning",
        title: "YOLOv8 Waste Classification",
        summary:
          "Built a four-class waste image classification system with Ultralytics YOLOv8, covering training, validation, confusion matrix, and course paper analysis.",
        result: "Top-1 accuracy around 87.9%; paper summary reports system accuracy around 86.2%.",
        tags: ["YOLOv8", "PyTorch", "Image Classification", "Training"]
      },
      {
        type: "AI MVP",
        title: "AI Phone Service for Bakery Orders",
        summary:
          "Built a local Python MVP that decomposes natural-language ordering into a state machine, order APIs, and a web call simulation.",
        result: "Implemented menu lookup, stock filtering, order draft, confirmation, fallback, and call logs.",
        tags: ["Python", "HTTP API", "SQLite", "Agent Flow"]
      },
      {
        type: "NLP",
        title: "Text Vectorization Comparison",
        summary:
          "Compared Bag of Words, Word2Vec, and BERT in an NLP course and demonstrated text classification with Python examples.",
        result: "Covered traditional term features, word vectors, and pretrained Transformer workflows.",
        tags: ["NLP", "BERT", "Word2Vec", "Transformers"]
      },
      {
        type: "Data Analysis",
        title: "Credit Card Fraud Detection",
        summary:
          "Explored credit card transaction data with Pandas and used IsolationForest to detect abnormal transactions.",
        result: "Practiced the basic unsupervised anomaly detection flow for financial risk scenarios.",
        tags: ["Pandas", "Scikit-learn", "Anomaly Detection", "Finance"]
      },
      {
        type: "Frontend / Mini Program",
        title: "WeChat Mini Program Profile Flow",
        summary:
          "Built login navigation and a multi-step profile form with MBTI, goals, interest tags, and self-introduction interactions.",
        result: "Practiced form flow, state toggling, and mobile page structure.",
        tags: ["WeChat Mini Program", "JavaScript", "Forms", "Frontend"]
      },
      {
        type: "Image Processing",
        title: "OpenCV Edge Detection Notebook",
        summary:
          "Organized first/second derivatives, Prewitt, Sobel, and Laplacian edge detection concepts with notebook demos.",
        result: "Created reusable study material around image boundaries, high-frequency information, and kernels.",
        tags: ["OpenCV", "NumPy", "Matplotlib", "Sobel"]
      }
    ],
    skillsKicker: "Skills",
    skillsTitle: "Skills paired with evidence, not just keywords",
    skillGroups: [
      {
        name: "Data",
        evidence: "Fraud detection, field analysis, reporting, and cleaning direction",
        items: ["Pandas", "Excel", "Tableau", "Data Cleaning", "Anomaly Detection", "Visualization"]
      },
      {
        name: "ML / AI",
        evidence: "IsolationForest, deep learning basics, AI-assisted development",
        items: ["Scikit-learn", "IsolationForest", "Deep Learning Basics", "AI Tools", "Model Evaluation"]
      },
      {
        name: "CV / Image",
        evidence: "YOLOv8 waste classification and OpenCV edge detection",
        items: ["YOLOv8", "PyTorch", "OpenCV", "Image Classification", "Confusion Matrix", "Sobel / Laplacian"]
      },
      {
        name: "NLP",
        evidence: "Text vectorization comparison and text classification workflow",
        items: ["Bag of Words", "Word2Vec", "BERT", "Transformers", "Text Classification"]
      },
      {
        name: "Development",
        evidence: "AI service MVP, web backend, and mini program practice",
        items: ["Python", "JavaScript", "SQLite", "HTTP API", "WeChat Mini Program"]
      },
      {
        name: "Work Style",
        evidence: "Internship execution, student organization communication, feedback handling",
        items: ["Communication", "Execution", "Feedback", "Learning Ability", "Progress Sync"]
      }
    ],
    experienceKicker: "Experience",
    experienceTitle: "Communication, execution, and feedback are the reliability I can deliver first",
    experiences: [
      {
        period: "2023.07 - 2023.08",
        role: "Engineering Drafting Intern",
        org: "Guizhou Jingweiheng Environmental Engineering Co., Ltd.",
        body:
          "Followed department rules, completed drafting-related tasks on time, asked questions proactively, and iterated based on feedback."
      },
      {
        period: "Undergraduate years",
        role: "Student Union Experience",
        org: "Two years of organization and communication practice",
        body:
          "Participated in task allocation, event collaboration, progress updates, and unexpected issue handling."
      }
    ],
    planKicker: "Plan",
    planTitle: "A 30 / 60 / 90 day growth rhythm after joining",
    growthPlan: [
      {
        phase: "30 Days",
        title: "Understand business data and team norms",
        body: "Learn data sources, field definitions, reporting rules, and team collaboration habits."
      },
      {
        phase: "60 Days",
        title: "Join data processing and report maintenance",
        body: "Participate in cleaning, statistics, visualization, and reporting with reusable workflows."
      },
      {
        phase: "90 Days",
        title: "Own small analysis tasks",
        body: "Independently complete small analysis requests and produce findings, issue records, and improvements."
      }
    ],
    moreKicker: "More",
    moreTitle: "Beyond technology, I keep room for expression, taste, and life",
    moreAbout: [
      { title: "Certificates and Interests", body: "Level 9 drawing, Level 4 piano; interested in drawing, games, and films." },
      { title: "Language and Communication", body: "Mandarin, Guizhou dialect, basic English; ENFJ, communicative and open to feedback." },
      { title: "Creative Trace", body: "Bilibili nickname: 雪辰雪辰雪, a small doorway for video and content interests." }
    ],
    contactKicker: "Contact",
    contactTitle: "Feel free to contact me for my background and job interests.",
    links: [
      { label: "Phone", note: "18685384884", href: "tel:18685384884", icon: "TEL" },
      { label: "Email", note: "2396373936@qq.com", href: "mailto:2396373936@qq.com", icon: "@" },
      {
        label: "Bilibili",
        note: "雪辰雪辰雪",
        href: "https://space.bilibili.com/20182795?spm_id_from=333.1007.0.0",
        icon: "B"
      }
    ],
    footerText: "© 2026 Panyu Chen. Learning and updating continuously."
  }
};

let currentLanguage = "zh";

const languageToggle = document.querySelector(".language-toggle");
const languageLabel = document.querySelector("[data-lang-label]");
const heroStats = document.querySelector("[data-hero-stats]");
const factGrid = document.querySelector("[data-facts]");
const projectGrid = document.querySelector("[data-projects]");
const skillGroups = document.querySelector("[data-skill-groups]");
const experienceList = document.querySelector("[data-experiences]");
const growthPlan = document.querySelector("[data-growth-plan]");
const moreAbout = document.querySelector("[data-more-about]");
const contactLinks = document.querySelector("[data-links]");

function setTextContent(language) {
  const dictionary = content[language];

  document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  document.title = dictionary.documentTitle;
  languageLabel.textContent = dictionary.langLabel;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = dictionary[key] || "";
  });
}

function createTagList(items, className = "tag") {
  const wrap = document.createElement("div");
  wrap.className = `${className}-list`;

  items.forEach((item) => {
    const tag = document.createElement("span");
    tag.className = className;
    tag.textContent = item;
    wrap.append(tag);
  });

  return wrap;
}

function renderHeroStats(language) {
  const fragment = document.createDocumentFragment();

  content[language].heroStats.forEach((item) => {
    const stat = document.createElement("div");
    stat.className = "hero-stat";

    const value = document.createElement("strong");
    value.textContent = item.value;

    const label = document.createElement("span");
    label.textContent = item.label;

    stat.append(value, label);
    fragment.append(stat);
  });

  heroStats.replaceChildren(fragment);
}

function renderFacts(language) {
  const fragment = document.createDocumentFragment();

  content[language].facts.forEach((item) => {
    const fact = document.createElement("div");
    fact.className = "fact-item";

    const label = document.createElement("span");
    label.className = "fact-label";
    label.textContent = item.label;

    const value = document.createElement("strong");
    value.textContent = item.value;

    fact.append(label, value);
    fragment.append(fact);
  });

  factGrid.replaceChildren(fragment);
}

function renderProjects(language) {
  const fragment = document.createDocumentFragment();

  content[language].projects.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const head = document.createElement("div");
    head.className = "project-head";

    const type = document.createElement("span");
    type.className = "project-type";
    type.textContent = item.type;

    const number = document.createElement("span");
    number.className = "project-number";
    number.textContent = String(index + 1).padStart(2, "0");

    const title = document.createElement("h3");
    title.textContent = item.title;

    const summary = document.createElement("p");
    summary.textContent = item.summary;

    const result = document.createElement("p");
    result.className = "project-result";
    result.textContent = item.result;

    head.append(type, number);
    card.append(head, title, summary, result, createTagList(item.tags, "project-tag"));
    fragment.append(card);
  });

  projectGrid.replaceChildren(fragment);
}

function renderSkillGroups(language) {
  const fragment = document.createDocumentFragment();

  content[language].skillGroups.forEach((group) => {
    const card = document.createElement("article");
    card.className = "skill-card";

    const title = document.createElement("h3");
    title.textContent = group.name;

    const evidence = document.createElement("p");
    evidence.textContent = group.evidence;

    const bar = document.createElement("span");
    bar.className = "skill-evidence-bar";
    bar.setAttribute("aria-hidden", "true");

    card.append(title, evidence, bar, createTagList(group.items, "skill-tag"));
    fragment.append(card);
  });

  skillGroups.replaceChildren(fragment);
}

function renderExperiences(language) {
  const fragment = document.createDocumentFragment();

  content[language].experiences.forEach((item) => {
    const card = document.createElement("article");
    card.className = "experience-card";

    const period = document.createElement("span");
    period.className = "experience-period";
    period.textContent = item.period;

    const title = document.createElement("h3");
    title.textContent = item.role;

    const org = document.createElement("strong");
    org.textContent = item.org;

    const body = document.createElement("p");
    body.textContent = item.body;

    card.append(period, title, org, body);
    fragment.append(card);
  });

  experienceList.replaceChildren(fragment);
}

function renderGrowthPlan(language) {
  const fragment = document.createDocumentFragment();

  content[language].growthPlan.forEach((item) => {
    const step = document.createElement("article");
    step.className = "timeline-step";

    const phase = document.createElement("span");
    phase.className = "timeline-phase";
    phase.textContent = item.phase;

    const title = document.createElement("h3");
    title.textContent = item.title;

    const body = document.createElement("p");
    body.textContent = item.body;

    step.append(phase, title, body);
    fragment.append(step);
  });

  growthPlan.replaceChildren(fragment);
}

function renderMoreAbout(language) {
  const fragment = document.createDocumentFragment();

  content[language].moreAbout.forEach((item) => {
    const card = document.createElement("article");
    card.className = "more-card";

    const title = document.createElement("h3");
    title.textContent = item.title;

    const body = document.createElement("p");
    body.textContent = item.body;

    card.append(title, body);
    fragment.append(card);
  });

  moreAbout.replaceChildren(fragment);
}

function renderLinks(language) {
  const fragment = document.createDocumentFragment();

  content[language].links.forEach((item) => {
    const link = document.createElement("a");
    link.className = "contact-link";
    link.href = item.href;
    link.setAttribute("aria-label", `${item.label}: ${item.note}`);

    if (item.href.startsWith("http")) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }

    const icon = document.createElement("span");
    icon.className = "contact-icon";
    icon.textContent = item.icon;
    icon.setAttribute("aria-hidden", "true");

    const copy = document.createElement("span");
    const name = document.createElement("span");
    name.className = "contact-name";
    name.textContent = item.label;

    const note = document.createElement("span");
    note.className = "contact-note";
    note.textContent = item.note;
    copy.append(name, note);

    const arrow = document.createElement("span");
    arrow.className = "contact-arrow";
    arrow.textContent = "→";
    arrow.setAttribute("aria-hidden", "true");

    link.append(icon, copy, arrow);
    fragment.append(link);
  });

  contactLinks.replaceChildren(fragment);
}

function applyLanguage(language) {
  currentLanguage = language;
  setTextContent(language);
  renderHeroStats(language);
  renderFacts(language);
  renderProjects(language);
  renderSkillGroups(language);
  renderExperiences(language);
  renderGrowthPlan(language);
  renderMoreAbout(language);
  renderLinks(language);
}

function revealSections() {
  const sections = document.querySelectorAll(".section-reveal");

  if (!("IntersectionObserver" in window)) {
    sections.forEach((section) => section.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  sections.forEach((section) => observer.observe(section));
}

languageToggle.addEventListener("click", () => {
  applyLanguage(currentLanguage === "zh" ? "en" : "zh");
});

applyLanguage(currentLanguage);
revealSections();
