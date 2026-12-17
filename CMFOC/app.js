/* CMFOC 3.1 Flagship Showcase v2.1 — Dynamic 3-Phase FOC Canvas, Switchers & Zoom Lightbox */

(() => {
  "use strict";

  /* ---------------- 0. Living 3-Phase FOC Harmonic Wave Field Canvas ---------------- */
  const canvas = document.getElementById("bg-field");
  if (canvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let mouseX = 0.5;
    let mouseY = 0.5;
    let scrollY = 0;
    let rafId = 0;

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener(
      "mousemove",
      (e) => {
        mouseX = e.clientX / Math.max(w, 1);
        mouseY = e.clientY / Math.max(h, 1);
      },
      { passive: true }
    );
    window.addEventListener(
      "scroll",
      () => {
        scrollY = window.scrollY || 0;
      },
      { passive: true }
    );
    resize();

    // Subtle luminous floating particles representing rotor flux nodes
    const particles = Array.from({ length: 28 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41 + 17) % 100) / 100,
      r: 1.2 + (i % 3) * 0.65,
      vx: ((i % 2 === 0 ? 1 : -1) * (0.00004 + (i % 5) * 0.000012)),
      vy: (-0.00003 - (i % 4) * 0.00001),
      color: i % 3 === 0 ? "56, 189, 248" : i % 3 === 1 ? "52, 211, 153" : "245, 158, 11",
    }));

    const phases = [
      { offset: 0, color: "rgba(56, 189, 248, 0.16)", glow: "rgba(56, 189, 248, 0.05)", amp: 44, yFrac: 0.34 },
      { offset: (2 * Math.PI) / 3, color: "rgba(52, 211, 153, 0.14)", glow: "rgba(52, 211, 153, 0.04)", amp: 38, yFrac: 0.54 },
      { offset: (4 * Math.PI) / 3, color: "rgba(245, 158, 11, 0.11)", glow: "rgba(245, 158, 11, 0.03)", amp: 34, yFrac: 0.74 },
    ];

    function render(now) {
      if (document.hidden) {
        rafId = requestAnimationFrame(render);
        return;
      }
      ctx.clearRect(0, 0, w, h);
      const t = now * 0.00055 + scrollY * 0.0009;
      const mx = (mouseX - 0.5) * 28;
      const my = (mouseY - 0.5) * 22;

      // Draw 3 gently flowing 120-deg phase-shifted FOC sine curves
      for (const p of phases) {
        const baseY = h * p.yFrac + my * 0.45;
        ctx.beginPath();
        const step = Math.max(18, Math.floor(w / 72));
        for (let x = 0; x <= w + step; x += step) {
          const nx = x / Math.max(w, 1);
          const wave =
            Math.sin(nx * Math.PI * 2.4 + t + p.offset) * p.amp +
            Math.sin(nx * Math.PI * 5.2 - t * 0.7 + p.offset) * (p.amp * 0.24);
          const y = baseY + wave;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Soft halo duplicate
        ctx.strokeStyle = p.glow;
        ctx.lineWidth = 8;
        ctx.stroke();
      }

      // Draw drifting flux particles
      for (const pt of particles) {
        pt.x = (pt.x + pt.vx + 1) % 1;
        pt.y = (pt.y + pt.vy + 1) % 1;
        const px = pt.x * w + mx * 0.35;
        const py = pt.y * h + my * 0.35;
        ctx.beginPath();
        ctx.arc(px, py, pt.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${pt.color}, 0.34)`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    }

    rafId = requestAnimationFrame(render);
  }

  /* ---------------- 1. Simulink Hardware Support Package V2.0 & XCP Switcher ---------------- */
  const XCP_VIEWS = {
    abz1k: {
      src: "assets/xcp-abz-1khz.webp",
      title: "6 Mbaud · 1000 Hz 真机采波，算法效果立等可见",
      desc: "支持 CH343 6 Mbaud 高速 XCP 与 29 路 1 kHz 实时遥测，仿真调通的算法直接一键编译下板实测对照。",
    },
    library: {
      src: "assets/xcp-v2-library.webp",
      title: "CMFOC31_lib · 原生中文板级驱动与 29 路信号库",
      desc: "注册进 Simulink Library Browser：包含 12 个 1 kHz 遥测解析块、5 个 20 kHz 快环接口与 ADC / ABZ / PWM / LED / AS5600 五大中文配参驱动块。",
    },
    project: {
      src: "assets/xcp-v2-project.webp",
      title: "CMFOC_New · 一键新建个人独立双速率算法工程",
      desc: "无需改动官方例程，在独立目录生成专属 SLX 与 PreRUN.m，支持 10/20 kHz ADC 硬件中断调度、1 kHz 监控面板与在线参数热改。",
    },
    fastloop: {
      src: "assets/xcp-v2-fast.webp",
      title: "20 kHz 快环用户算法区 · Normal 仿真与真机一套接线",
      desc: "双击 Fast 即可直接替换自己的控制算法并拖拽板级 ADC / ABZ 模块，离线走仿真输入、编译代码直连 GD32F527 底层外设。",
    },
    dyno1200: {
      src: "assets/xcp-dyno-1200rpm.webp",
      title: "1200 rpm · M2 分级 1 A / 2 A 双伺服主动对拖",
      desc: "双台 200 W 工业伺服刚性联轴对拖：2 A 制动档稳态 1200.01 rpm，瞬态加载跌落 1184.48 rpm 即刻拉回，抗扰验证一目了然。",
    },
    foc: {
      src: "assets/xcp-foc-model.webp",
      title: "ABZ 有感 & SMO 无感统一固件 · 双环 FOC 底层框图",
      desc: "清晰分层的 Clarke → Park → 速度/电流双 PI → 逆 Park → SVPWM 中文框图，修改算法后通过工具条一键构建与下载。",
    },
  };

  const xcpImg = document.getElementById("xcp-img");
  const xcpTitle = document.getElementById("xcp-title");
  const xcpDesc = document.getElementById("xcp-desc");
  let curXcp = "abz1k";

  function setXcp(key) {
    const d = XCP_VIEWS[key];
    if (!d) return;
    curXcp = key;
    xcpImg.src = d.src;
    xcpImg.alt = d.title;
    xcpTitle.textContent = d.title;
    xcpDesc.textContent = d.desc;
    document.querySelectorAll("[data-xcp]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-xcp") === key);
    });
  }
  document.querySelectorAll("[data-xcp]").forEach((b) => {
    b.addEventListener("click", () => setXcp(b.getAttribute("data-xcp")));
  });

  /* ---------------- 2. High-Power Thermal, Bench & RIGOL Oscilloscope Proof ---------------- */
  const PROOF_VIEWS = {
    thermal: {
      src: "assets/bench-highpower-thermal.webp",
      light: true,
      title: "高功率热应力拷机 · 4.5 A 持续 14 秒温升仅 +2.1 °C",
      desc: "5,000 rpm 下注入 4.5 A 连续 / 4.95 A 峰值相电流满额拷机 31.9 s 零故障，功率区 NTC 仅从 25.2 °C 升至 27.3 °C；高速无感同步突破 9,732 rpm。",
      metrics: [
        { k: "4.5 A 持续 14 s 温升", v: "+2.1 °C", cls: "em" },
        { k: "24 V 无感最高转速", v: "9,732 rpm", cls: "" },
        { k: "瞬时峰值相电流", v: "4.95 A", cls: "am" },
      ],
    },
    prop: {
      src: "assets/bench-prop-bkin.webp",
      light: true,
      title: "24 V 带桨 16.13 W 持续加载 & 硬件 BKIN 精密保护",
      desc: "3,550 rpm 持续输出 16.13 W 拷机 8 s 功率区仅升 +0.3 °C；硬件母线 OCP 比较器直连 BKIN 微秒级锁存，两轮门限复现精度 0.09% (4 mA)。",
      metrics: [
        { k: "带桨拷机 8 s 温升", v: "+0.3 °C", cls: "em" },
        { k: "硬件 BKIN 复现精度", v: "4 mA (0.09%)", cls: "am" },
        { k: "编码器独立校验读数", v: "135,474 零错", cls: "" },
      ],
    },
    "rigol-dt": {
      src: "assets/rigol-deadtime-150ns.webp",
      light: false,
      title: "RIGOL 实测 · 150 ns 精准死区零共通",
      desc: "625 MSa/s 抓取下管关断至上管开通瞬态，上升时间仅 10.0 ns，死区窗口干净清晰，杜绝上下桥臂直通风险。",
      metrics: [
        { k: "上管驱动上升时间", v: "10.0 ns", cls: "em" },
        { k: "硬件死区实测", v: "150 ns", cls: "" },
        { k: "在线可调死区范围", v: "100–1500 ns", cls: "am" },
      ],
    },
    "rigol-vgs": {
      src: "assets/rigol-vgs-floating.webp",
      light: false,
      title: "RIGOL 实测 · 高侧浮地 Vgs 差分波形",
      desc: "通过 Math1 (CH1-CH2) 实时还原高侧自举栅源电压 Vgs，关断果断干净，驱动幅值稳定在 15.08 V，零米勒误导通。",
      metrics: [
        { k: "高侧驱动幅值", v: "15.08 V", cls: "em" },
        { k: "关断底端电压", v: "-0.62 V", cls: "" },
        { k: "采样速率", v: "1 GSa/s", cls: "am" },
      ],
    },
    "rigol-pwm": {
      src: "assets/rigol-pwm-overview.webp",
      light: false,
      title: "RIGOL 实测 · 20 kHz 互补 PWM 全景",
      desc: "上下桥臂严格居中互补对称，母线 24 V 下稳态高电平干净利落，支持运行期在线平滑切换 10–30 kHz 载波频率。",
      metrics: [
        { k: "双轴错相相位", v: "180°", cls: "em" },
        { k: "载波在线调节", v: "10–30 kHz", cls: "" },
        { k: "200 MHz 峰值 ISR", v: "8.9 µs", cls: "am" },
      ],
    },
    anticog: {
      src: "assets/bench-anticogging.webp",
      light: true,
      title: "1–30 RPM 超低速 · 256 点 ILC 迭代抗齿槽",
      desc: "双路 180° 错相独立闭环 + 二轮迭代学习（ILC）齿槽转矩前馈，Bank 1 掉电保存，1 RPM 位置线性度逼近 12 位编码器物理极限。",
      metrics: [
        { k: "3 RPM 位置误差降幅", v: "-83.6%", cls: "em" },
        { k: "10 RPM 转速波动降幅", v: "-70.8%", cls: "" },
        { k: "1 RPM 线性度 RMS", v: "0.11°", cls: "am" },
      ],
    },
    timing: {
      src: "assets/bench-timing-waveforms.webp",
      light: true,
      title: "20 kHz ADC 同步采样优化 · 电流纹波直降 7 倍",
      desc: "双 ADC 同步采样对齐低侧导通静默窗口中心 + 前后半周期平均电压重构，Id/Iq 纹波由 400+ mA 断崖式压降至 50 mA RMS。",
      metrics: [
        { k: "Id / Iq 纹波抑制", v: "7× 降噪", cls: "em" },
        { k: "电流环阶跃带宽", v: "231 Hz", cls: "am" },
        { k: "采样对齐窗口", v: "PWM 顶点 -1 µs", cls: "" },
      ],
    },
    noise: {
      src: "assets/bench-current-noise.webp",
      light: true,
      title: "4.0–4.5 mA RMS 采样底噪 & 6 矢量静态自检",
      desc: "开尔文差分取样线配合 AGND/PGND 分区单点汇合 Layout，四通道零电流底噪仅 4.0–4.5 mA RMS，6 方向静态矢量激励秒级定位通道状态。",
      metrics: [
        { k: "四通道零电流底噪", v: "4.0 mA RMS", cls: "em" },
        { k: "有效线性采样量程", v: "±7.75 A", cls: "" },
        { k: "第三相电流重建", v: "KCL 实时合成", cls: "am" },
      ],
    },
  };

  const proofStage = document.getElementById("proof-stage");
  const proofImg = document.getElementById("proof-img");
  const proofTitle = document.getElementById("proof-title");
  const proofDesc = document.getElementById("proof-desc");
  const proofMetrics = document.getElementById("proof-metrics");
  const proofZoomBtn = document.getElementById("proof-zoom-btn");
  let curProof = "thermal";

  function setProof(key) {
    const d = PROOF_VIEWS[key];
    if (!d) return;
    curProof = key;
    proofImg.src = d.src;
    proofImg.alt = d.title;
    proofStage.classList.toggle("light", d.light);
    proofTitle.textContent = d.title;
    proofDesc.textContent = d.desc;
    proofMetrics.innerHTML = d.metrics
      .map((m) => `<div class="big-metric ${m.cls}"><span class="mk">${m.k}</span><span class="mv">${m.v}</span></div>`)
      .join("");
    document.querySelectorAll("[data-proof]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-proof") === key);
    });
  }
  document.querySelectorAll("[data-proof]").forEach((b) => {
    b.addEventListener("click", () => setProof(b.getAttribute("data-proof")));
  });
  setProof("thermal");

  /* ---------------- 3. Hardware Gallery Switcher ---------------- */
  const HW_VIEWS = {
    "pin-front": {
      src: "assets/cmfoc31-pinout-front-pro.webp",
      light: false,
      caption: "⤢ CMFOC 3.1 正面引脚产品图 · 点击 200% 缩放",
      title: "CMFOC 3.1 正面完整引脚定义图（J1–J33 · 6 层沉金板）",
    },
    "pin-back": {
      src: "assets/cmfoc31-pinout-back.webp",
      light: true,
      caption: "⤢ CMFOC 3.1 背面镜像引脚图 · 点击 200% 缩放",
      title: "CMFOC 3.1 背面水平翻转镜像引脚与关键器件图",
    },
    "real-front": {
      src: "assets/cmfoc-real-front.webp",
      light: false,
      caption: "⤢ 实拍绿油沉金正面工艺 · 点击放大",
      title: "CMFOC 驱动板正面实拍细节",
    },
    "real-back": {
      src: "assets/cmfoc-real-back.webp",
      light: false,
      caption: "⤢ 实拍背面紧凑布局与丝印 · 点击放大",
      title: "CMFOC 驱动板背面实拍细节",
    },
    "enclosure-31": {
      src: "assets/cmfoc31-r02-exploded.webp",
      light: true,
      caption: "⤢ CMFOC 3.1 专属散热外壳 R02 爆炸视图",
      title: "CMFOC 3.1 专属开槽散热外壳 R02 爆炸结构预览",
    },
    "enclosure-r01": {
      src: "assets/cmfoc-enclosure-exploded.webp",
      light: true,
      caption: "⤢ 散热开槽外壳整机装配爆炸渲染",
      title: "CMFOC 配套散热外壳整机装配爆炸图",
    },
  };

  const hwStage = document.getElementById("hw-stage");
  const hwImg = document.getElementById("hw-img");
  const hwCaption = document.getElementById("hw-caption");
  let curHw = "pin-front";

  function setHw(key) {
    const d = HW_VIEWS[key];
    if (!d) return;
    curHw = key;
    hwImg.src = d.src;
    hwImg.alt = d.title;
    hwStage.classList.toggle("light", d.light);
    hwCaption.textContent = d.caption;
    document.querySelectorAll("[data-hw]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-hw") === key);
    });
  }
  document.querySelectorAll("[data-hw]").forEach((b) => {
    b.addEventListener("click", () => setHw(b.getAttribute("data-hw")));
  });

  /* ---------------- 4. CLI Quick-Start Switcher (Inside Drawer) ---------------- */
  const CMDS = {
    fw: `# 编译 CMFOC 3.1 (200 MHz / v1.4 高功率模式 / 零警告 C11)
powershell -ExecutionPolicy Bypass -File .\\tools\\build.ps1 -Target CMFOC31_Release

# 通过 DAPLink (CMSIS-DAP) 一键烧录
powershell -ExecutionPolicy Bypass -File .\\tools\\flash.ps1 -Target CMFOC31_Release`,
    studio: `# 源码运行 CMFOC Studio v1.4.0 (GPU 60 FPS + 1000 Hz 示波)
powershell -ExecutionPolicy Bypass -File .\\host\\run_studio.ps1

# 打包免安装单文件 Windows 可执行程序
powershell -ExecutionPolicy Bypass -File .\\tools\\package_studio.ps1`,
    xcp: `% MATLAB R2024b — 一行命令安装 CMFOC 3.1 硬件支持包 V2.0
CMFOC_Install('COM10')

% 打开有感 / 无感离线仿真，或一键新建独立算法工程
CMFOC_Open('ABZ', 'normal')
CMFOC_New('D:\\MyExperiments\\ScopeLab\\ScopeLab.slx')`,
  };

  const cmdPre = document.getElementById("cmd-pre");
  const copyCmdBtn = document.getElementById("copy-cmd-btn");
  let curCmd = "fw";

  function setCmd(key) {
    if (!CMDS[key]) return;
    curCmd = key;
    cmdPre.textContent = CMDS[key];
    document.querySelectorAll("[data-cmd]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-cmd") === key);
    });
  }
  document.querySelectorAll("[data-cmd]").forEach((b) => {
    b.addEventListener("click", () => setCmd(b.getAttribute("data-cmd")));
  });
  setCmd("fw");

  copyCmdBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(CMDS[curCmd]);
      copyCmdBtn.textContent = "已复制 ✓";
      setTimeout(() => (copyCmdBtn.textContent = "复制命令"), 1800);
    } catch {
      copyCmdBtn.textContent = "请手动复制";
    }
  });

  /* ---------------- 5. Full-Screen 200% Zoomable Lightbox ---------------- */
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbTitle = document.getElementById("lb-title");
  const lbStage = document.getElementById("lb-stage");
  const lbZoom = document.getElementById("lb-zoom");
  const lbClose = document.getElementById("lb-close");
  let zoomed = false;

  function setZoom(z) {
    zoomed = z;
    lbStage.classList.toggle("zoomed", z);
    if (z && lbImg.naturalWidth) {
      lbImg.style.width = `${Math.max(lbImg.naturalWidth * 1.15, 1800)}px`;
      lbZoom.textContent = "适应窗口";
    } else {
      lbImg.style.width = "";
      lbZoom.textContent = "放大 200%";
    }
  }

  function openLightbox(src, title) {
    lbImg.src = src;
    lbImg.alt = title;
    lbTitle.textContent = title;
    setZoom(false);
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lb.classList.remove("open");
    document.body.style.overflow = "";
    setZoom(false);
  }

  document.querySelectorAll("[data-lightbox-src]").forEach((el) => {
    el.addEventListener("click", () => {
      openLightbox(el.getAttribute("data-lightbox-src"), el.getAttribute("data-lightbox-title") || "高清预览");
    });
  });

  xcpImg.addEventListener("click", () => openLightbox(XCP_VIEWS[curXcp].src, XCP_VIEWS[curXcp].title));
  proofImg.addEventListener("click", () => openLightbox(PROOF_VIEWS[curProof].src, PROOF_VIEWS[curProof].title));
  proofZoomBtn.addEventListener("click", () => openLightbox(PROOF_VIEWS[curProof].src, PROOF_VIEWS[curProof].title));
  hwImg.addEventListener("click", () => openLightbox(HW_VIEWS[curHw].src, HW_VIEWS[curHw].title));

  lbZoom.addEventListener("click", () => setZoom(!zoomed));
  lbImg.addEventListener("click", () => setZoom(!zoomed));
  lbClose.addEventListener("click", closeLightbox);
  lb.addEventListener("click", (e) => {
    if (e.target === lb || e.target === lbStage) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lb.classList.contains("open")) closeLightbox();
  });

  /* ---------------- 6. Copy Email & Mobile Nav & Scroll Reveal ---------------- */
  const copyMailBtn = document.getElementById("copy-mail-btn");
  const copyMailToast = document.getElementById("copy-mail-toast");
  if (copyMailBtn) {
    copyMailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("sunjiyi666@foxmail.com");
        copyMailToast.textContent = "已复制邮箱 sunjiyi666@foxmail.com";
        setTimeout(() => (copyMailToast.textContent = ""), 2500);
      } catch {
        copyMailToast.textContent = "邮箱：sunjiyi666@foxmail.com";
      }
    });
  }

  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );
    reveals.forEach((el) => obs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }
})();
