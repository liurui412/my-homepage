
/* =========================================================
   个人作品集配置
   只需要修改这里的电话、邮箱和项目链接
========================================================= */

const CONFIG = {
  phone: "13108087286",
  email: "2084029539@qq.com",

  // 如果项目有可公开访问的链接，在对应位置填写。
  // 暂时没有公开链接时留空，页面会自动隐藏该链接按钮。
  links: {
    shuyi: "https://liurui412.github.io/shuyi-download/",
    cherry: "https://udify.app/chat/cW6t8CRvsZGLX413",
    corn: ""
  }
};


/* =========================================================
   项目数据
   图片路径使用 assets/images/ 文件夹中的图片
========================================================= */

const PROJECTS = {
  shuyi: {
    id: "shuyi",
    number: "01",
    // category: "PERSONAL PRODUCT · FLUTTER",
    title: "书忆｜阅读与观影记录 App",
    lead: "面向阅读与观影爱好者的个人记录工具，希望让作品收藏、阅读记录和个人感想拥有一个简洁、连续且便于回顾的空间。",
    tags: ["产品设计", "Flutter", "Dart", "SQLite / Drift", "本地优先", "AI 能力集成"],

    images: [
      "assets/images/image1.png",
      "assets/images/image2.png",
      "assets/images/image3.png",
      "assets/images/image4.png",
      "assets/images/image5.png"
    ],

    sections: [
      {
        title: "01 / 项目背景",
        text: "阅读和观影过程中，作品信息、阅读进度和个人感想容易分散在不同平台或笔记中，后续查找与回顾不够方便。因此，希望设计一款以个人记录为核心的移动应用，将作品管理与感想记录整合起来。"
      },
      {
        title: "02 / 产品目标",
        items: [
          "提供统一的书籍与影视作品记录入口。",
          "让用户能够记录作品信息、阅读状态和个人感想。",
          "通过分类、搜索等方式提升内容查找效率。",
          "优先保障本地使用体验，让离线状态下也能正常记录。"
        ]
      },
      {
        title: "03 / 核心功能",
        items: [
          "作品管理：记录书籍与影视作品信息。",
          "感想记录：支持编辑个人阅读、观影感想。",
          "分类与检索：帮助用户整理和查找已有记录。",
          "图片与信息录入：支持封面管理及 OCR 等辅助录入能力。",
          "数据持久化：基于本地数据库保存个人记录。"
        ]
      },
      {
        title: "04 / 我的实践",
        items: [
          "梳理阅读与观影记录场景，规划主要功能和页面结构。",
          "参与界面设计、交互细节与页面开发。",
          "使用 Flutter / Dart 实现移动端功能。",
          "使用 SQLite / Drift 进行本地数据管理。",
          "探索 OCR、作品搜索等 AI 能力在录入流程中的应用。"
        ]
      },
      {
        title: "05 / 技术实现",
        text: "客户端使用 Flutter 与 Dart 构建，采用 SQLite / Drift 管理本地数据。部分联网能力通过 Node.js / TypeScript 云函数进行服务端处理，并接入 OCR、搜索等外部能力。具体功能以当前实际完成和可运行版本为准。"
      },
      {
        title: "06 / 项目思考",
        text: "理解产品设计与技术实现之间的关系：功能不仅要能够实现，还需要考虑用户录入成本、信息组织方式、数据可靠性以及长期使用体验。"
      }
    ]
  },

  cherry: {
    id: "cherry",
    number: "02",
    // category: "AI APPLICATION · DIFY",
    title: "车厘子水肥灌溉智能问答平台",
    lead: "面向车厘子种植管理场景，探索如何将农业知识、知识检索和智能问答流程结合，帮助用户更方便地获取种植管理相关信息。",
    tags: ["AI 应用", "Dify", "RAG", "Prompt", "工作流设计"],

    images: [
      "assets/images/image6.png",
      "assets/images/image7.png",
      "assets/images/image8.png",
      "assets/images/image9.png",
      "assets/images/image10.png"
    ],

    sections: [
      {
        title: "01 / 项目背景",
        text: "车厘子种植管理涉及水肥管理、种植知识和不同场景下的具体问题。传统资料查询需要用户自行查找和整理，信息获取过程相对分散。因此，项目尝试通过智能问答方式降低农业知识查询门槛。"
      },
      {
        title: "02 / 产品目标",
        items: [
          "围绕车厘子种植场景组织农业知识。",
          "通过自然语言交互降低信息查询门槛。",
          "结合知识检索，让回答能够参考已有知识内容。",
          "通过工作流编排组织不同处理步骤。"
        ]
      },
      {
        title: "03 / 核心设计",
        items: [
          "梳理种植管理问题与用户提问场景。",
          "整理农业知识内容并配置知识库。",
          "使用 Dify 编排智能问答工作流。",
          "设计提示词，引导模型理解用户问题并组织回答。",
          "围绕典型问题检查回答质量并进行调整。"
        ]
      },
      {
        title: "04 / 我的实践",
        items: [
          "参与农业场景需求梳理与功能规划。",
          "参与知识库内容组织和工作流配置。",
          "设计和调整 Prompt，观察不同问题下的回答表现。",
          "通过测试问题检查检索与回答效果。",
          "根据测试情况思考流程和知识内容的优化方向。"
        ]
      },
      {
        title: "05 / AI 产品思考",
        text: "农业问答场景不能只关注模型是否能够生成回答，还需要关注知识来源是否可靠、检索内容是否相关、回答是否贴合具体种植问题，以及遇到知识库没有覆盖的问题时如何处理。"
      },
      {
        title: "06 / 项目收获",
        text: "我接触 Agent 工作流 应用搭建过程，理解了知识库、检索、提示词和工作流之间的关系，认识到 AI 产品设计需要围绕真实业务问题组织能力，而不是简单地将模型对话接入页面。"
      }
    ]
  },

  corn: {
    id: "corn",
    number: "03",
    // category: "TEAM PROJECT · WEB APPLICATION",
    title: "深瞳识玉｜玉米表型与气孔多尺度检测系统",
    lead: "面向玉米表型与气孔检测场景的科研应用系统，参与 Web 界面设计、前端实现、数据上传和检测结果展示。",
    tags: ["团队项目", "Web", "界面设计", "前端实现", "数据可视化"],

    images: [
      "assets/images/image11.png",
      "assets/images/image12.png"
    ],

    sections: [
      {
        title: "01 / 项目背景",
        text: "项目围绕玉米表型与气孔多尺度检测需求，建设配套的 Web 应用系统，为数据上传、检测任务处理和结果查看提供统一的操作界面。"
      },
      {
        title: "02 / 系统功能",
        items: [
          "数据上传：支持检测所需的数据文件上传。",
          "任务处理：配合后端推理任务调度流程。",
          "结果展示：将检测结果以可视化方式呈现。",
          "页面交互：提供用户操作和结果查看入口。"
        ]
      },
      {
        title: "03 / 我的职责",
        items: [
          "参与 Web 界面设计与页面结构搭建。",
          "参与前端页面实现和交互开发。",
          "实现批量数据上传相关页面功能。",
          "参与检测结果可视化展示。",
          "配合后端完成推理任务调度相关协作。"
        ]
      },
      {
        title: "04 / 项目成果",
        text: "项目获得第 19 届四川省大学生计算机设计大赛国赛三等奖。"
      },
      {
        title: "05 / 项目收获",
        text: "理解科研算法能力如何通过产品界面转化为可使用的系统功能，也积累了前后端协作、数据处理流程和结果展示方面的实践经验。"
      }
    ]
  }
};


/* =========================================================
   通用 DOM 工具
========================================================= */

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];


/* =========================================================
   Toast 提示
========================================================= */

let toastTimer = null;

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 1800);
}


/* =========================================================
   联系方式：同步显示与点击复制
========================================================= */

function getContactValue(type) {
  if (type === "phone") {
    return CONFIG.phone;
  }

  if (type === "email") {
    return CONFIG.email;
  }

  return "";
}

function renderContactInfo() {
  const phone = CONFIG.phone;
  const email = CONFIG.email;

  const phoneText = phone && phone !== "请在这里填写你的电话号码"
    ? phone
    : "请填写电话号码";

  const phoneElements = [
    $("#profile-phone-value"),
    $("#phone-value")
  ];

  const emailElements = [
    $("#profile-email-value"),
    $("#email-value")
  ];

  phoneElements.forEach(element => {
    if (element) element.textContent = phoneText;
  });

  emailElements.forEach(element => {
    if (element) element.textContent = email;
  });
}

async function copyText(value) {
  if (!value) {
    throw new Error("没有可复制的内容");
  }

  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(value);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = value;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  textarea.style.pointerEvents = "none";

  document.body.appendChild(textarea);
  textarea.select();

  const success = document.execCommand("copy");
  textarea.remove();

  if (!success) {
    throw new Error("复制失败");
  }
}

async function handleCopy(type) {
  const value = getContactValue(type);

  if (!value || value === "请在这里填写你的电话号码") {
    showToast("请先填写电话号码");
    return;
  }

  try {
    await copyText(value);
    showToast(type === "phone" ? "电话号码已复制" : "邮箱已复制");
  } catch (error) {
    showToast("复制失败，请检查浏览器权限");
  }
}

function initCopyButtons() {
  $$(".copy-trigger").forEach(button => {
    button.addEventListener("click", () => {
      handleCopy(button.dataset.copy);
    });
  });

  renderContactInfo();
}


/* =========================================================
   手机端导航
========================================================= */

function initMobileMenu() {
  const toggle = $(".menu-toggle");
  const nav = $("#site-nav");

  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");

    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  $$("a", nav).forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", event => {
    if (!nav.contains(event.target) && !toggle.contains(event.target)) {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}


/* =========================================================
   项目详情弹窗
========================================================= */

const modal = $("#project-modal");
const modalContent = $("#modal-content");
const modalClose = $(".modal-close");

let currentProject = null;
let currentImageIndex = 0;
let galleryTimer = null;
let lastFocusedElement = null;

function getProjectLink(projectId) {
  return CONFIG.links[projectId] || "";
}

function buildProjectLinks(project) {
  const url = getProjectLink(project.id);

  if (!url) return "";

  return `
    <div class="modal-links">
      <a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">
        查看项目链接 ↗
      </a>
    </div>
  `;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function buildGallery(project) {
  if (!project.images || project.images.length === 0) {
    return "";
  }

  const dots = project.images.map((_, index) => `
    <button
      type="button"
      class="${index === 0 ? "active" : ""}"
      data-gallery-index="${index}"
      aria-label="切换到第 ${index + 1} 张图片"
    ></button>
  `).join("");

  return `
    <div class="gallery" data-gallery>
      <div class="gallery-stage">
        <img
          id="gallery-image"
          src="${escapeHTML(project.images[0])}"
          alt="${escapeHTML(project.title)} 项目图片 1"
        >
      </div>

      <button class="gallery-control prev" type="button" aria-label="上一张图片">‹</button>
      <button class="gallery-control next" type="button" aria-label="下一张图片">›</button>

      <div class="gallery-footer">
        <span class="gallery-count" id="gallery-count">
          01 / ${String(project.images.length).padStart(2, "0")}
        </span>
        <div class="gallery-dots">
          ${dots}
        </div>
      </div>
    </div>
  `;
}

function buildProjectSections(project) {
  return project.sections.map(section => {
    let content = "";

    if (section.text) {
      content += `<p>${escapeHTML(section.text)}</p>`;
    }

    if (section.items) {
      content += `
        <ul>
          ${section.items.map(item => `<li>${escapeHTML(item)}</li>`).join("")}
        </ul>
      `;
    }

    return `
      <section class="detail-section">
        <h3>${escapeHTML(section.title)}</h3>
        ${content}
      </section>
    `;
  }).join("");
}

function buildProjectHTML(project) {
  const tags = project.tags.map(tag => `
    <span>${escapeHTML(tag)}</span>
  `).join("");

  return `

    <h2 id="modal-title">
      ${escapeHTML(project.title)}
    </h2>

    <p class="modal-lead">
      ${escapeHTML(project.lead)}
    </p>

    <div class="modal-tags">
      ${tags}
    </div>

    ${buildProjectLinks(project)}

    ${buildGallery(project)}

    ${buildProjectSections(project)}
  `;
}

function openProject(projectId) {
  const project = PROJECTS[projectId];

  if (!project || !modal || !modalContent) return;

  stopGallery();

  lastFocusedElement = document.activeElement;
  currentProject = project;
  currentImageIndex = 0;

  modalContent.innerHTML = buildProjectHTML(project);

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");

  modal.querySelector(".project-modal").scrollTop = 0;

  modal.querySelector(".project-modal").focus();

  initGallery();
}

function closeProject() {
  if (!modal || !modal.classList.contains("is-open")) return;

  stopGallery();

  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");

  currentProject = null;

  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

function initProjectCards() {
  $$("[data-project]").forEach(card => {
    card.addEventListener("click", () => {
      openProject(card.dataset.project);
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeProject);
  }

  if (modal) {
    // 点击弹窗背面关闭
    modal.addEventListener("click", event => {
      if (event.target === modal) {
        closeProject();
      }
    });
  }

  // ESC 关闭
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal?.classList.contains("is-open")) {
      closeProject();
    }
  });
}


/* =========================================================
   图片轮播
========================================================= */

function stopGallery() {
  if (galleryTimer) {
    clearInterval(galleryTimer);
    galleryTimer = null;
  }
}

function updateGallery(index) {
  if (!currentProject) return;

  const images = currentProject.images;
  if (!images.length) return;

  currentImageIndex = (index + images.length) % images.length;

  const image = $("#gallery-image");
  const count = $("#gallery-count");

  if (image) {
    image.src = images[currentImageIndex];
    image.alt = `${currentProject.title} 项目图片 ${currentImageIndex + 1}`;
  }

  if (count) {
    count.textContent =
      `${String(currentImageIndex + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`;
  }

  $$(".gallery-dots button").forEach((dot, dotIndex) => {
    dot.classList.toggle("active", dotIndex === currentImageIndex);
  });
}

function startGallery() {
  stopGallery();

  if (!currentProject || currentProject.images.length < 2) return;

  galleryTimer = setInterval(() => {
    updateGallery(currentImageIndex + 1);
  }, 3500);
}

function initGallery() {
  if (!currentProject) return;

  const previous = $(".gallery-control.prev");
  const next = $(".gallery-control.next");

  if (previous) {
    previous.addEventListener("click", () => {
      updateGallery(currentImageIndex - 1);
      startGallery();
    });
  }

  if (next) {
    next.addEventListener("click", () => {
      updateGallery(currentImageIndex + 1);
      startGallery();
    });
  }

  $$(".gallery-dots button").forEach(dot => {
    dot.addEventListener("click", () => {
      updateGallery(Number(dot.dataset.galleryIndex));
      startGallery();
    });
  });

  const gallery = $("[data-gallery]");

  if (gallery) {
    gallery.addEventListener("mouseenter", stopGallery);
    gallery.addEventListener("mouseleave", startGallery);

    gallery.addEventListener("touchstart", stopGallery, { passive: true });
    gallery.addEventListener("touchend", startGallery, { passive: true });
  }

  startGallery();
}


/* =========================================================
   页面初始化
========================================================= */

function initCurrentYear() {
  const year = $("#current-year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initCopyButtons();
  initMobileMenu();
  initProjectCards();
  initCurrentYear();
});
