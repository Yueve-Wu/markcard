const STORAGE_LICENSE_KEY = "chatvault_license_v1";
const STORAGE_DEVICE_KEY = "chatvault_device_id_v1";
const PRODUCT_ID = "MARKCARD";

const THEMES = {
  "tech-blue": {
    name: "极简科技蓝",
    free: true,
    accent: "#0284c7",
    accentSoft: "#e0f2fe",
    paperBg: "#ffffff",
    cardBg: "#f8fafc",
    cardPanel: "#ffffff",
    cardBorder: "#cbd5e1",
    title: "#0f172a",
    text: "#1e293b",
    muted: "#64748b",
  },
  "paper-ink": {
    name: "纸墨经典",
    free: true,
    accent: "#334155",
    accentSoft: "#f1f5f9",
    paperBg: "#ffffff",
    cardBg: "#fafaf9",
    cardPanel: "#ffffff",
    cardBorder: "#d6d3d1",
    title: "#1c1917",
    text: "#292524",
    muted: "#78716c",
  },
  "amber-warm": {
    name: "琥珀暖阳",
    free: false,
    accent: "#b45309",
    accentSoft: "#fef3c7",
    paperBg: "#fffdf8",
    cardBg: "#fbf5e8",
    cardPanel: "#fffdf8",
    cardBorder: "#e7d8b9",
    title: "#451a03",
    text: "#44403c",
    muted: "#78716c",
  },
  "jade-forest": {
    name: "翡翠森林",
    free: false,
    accent: "#0f766e",
    accentSoft: "#ccfbf1",
    paperBg: "#ffffff",
    cardBg: "#f0fdfa",
    cardPanel: "#ffffff",
    cardBorder: "#99f6e4",
    title: "#134e4a",
    text: "#1e293b",
    muted: "#475569",
  },
  "dark-geek": {
    name: "暗夜极客",
    free: false,
    accent: "#38bdf8",
    accentSoft: "#172554",
    paperBg: "#0f172a",
    cardBg: "#0b1120",
    cardPanel: "#131c31",
    cardBorder: "#2a3b59",
    title: "#f8fafc",
    text: "#e2e8f0",
    muted: "#94a3b8",
  },
  "retro-mag": {
    name: "复古杂志",
    free: false,
    accent: "#be123c",
    accentSoft: "#ffe4e6",
    paperBg: "#fffaf7",
    cardBg: "#fdf2f0",
    cardPanel: "#ffffff",
    cardBorder: "#f3d0d7",
    title: "#4c0519",
    text: "#3f2e34",
    muted: "#7f5560",
  },
};

const RATIOS = {
  "3:4": { w: 900, h: 1200, free: true, label: "3:4 小红书" },
  "1:1": { w: 1080, h: 1080, free: false, label: "1:1 朋友圈" },
  "9:16": { w: 900, h: 1600, free: false, label: "9:16 竖屏长图" },
};

const TEMPLATES = {
  xhs: `# 别再用截图拼长图了：3 个独立开发者最省时的文档习惯

写完技术复盘或教程想发小红书和公众号？每次都要重新调字号、找配图、截七八张图再拼接，太消耗精力。

- 用纯 Markdown 写一遍正文
- 需要换页的地方敲一行 \`---\`
- 同时产出公众号排版 + 多页小红书配图

> 好工具的核心不是功能多，而是把重复排版时间压到 10 秒以内。

---

## 习惯一：用结构化分级替代手动加粗

把重点拆成「一级结论 + 三条行动清单 + 一句金句引用」：

1. **先给结论**：第一页让读者 3 秒看懂这组卡片解决什么问题；
2. **控制单页字数**：每张 3:4 卡片控制在 120–180 字最耐看；
3. **保留代码块与引用块**：提高信息密度和收藏率。

---

## 习惯二：本地处理，不把草稿交给未知服务器

\`\`\`javascript
// 所有排版与多页 Canvas 渲染均在本地完成
const pages = markdownText.split(/^\\s*---\\s*$/m);
console.log(\`已切分为 \${pages.length} 张高清卡片\`);
\`\`\`

欢迎体验 **MarkCard 墨卡**，把写作时间还给自己。`,

  review: `# Cloudflare Pages 零成本全栈实战复盘

过去搭建一个带付费解锁和自动发码的工具站，往往要买云主机、配数据库、写支付回调，光部署就耗掉好几天。

- 静态前端 + 边缘函数 \`_worker.js\` 同源部署
- KV 键值存储承担订单与激活码双向索引
- 中国大陆无代理直连毫秒响应

---

## 核心避坑：为什么选 Pages 而不是默认 Workers 子域？

1. 默认 \`*.workers.dev\` 在国内常遇到 DNS 污染或握手超时；
2. \`*.pages.dev\` 国内直连可正常完成 HTTPS 握手；
3. 前后端同域彻底省去跨域调试烦恼。

> 真实环境直连测通一遍，胜过纸上谈兵十次。`,

  wechat: `# 从零构建本地优先的 AI 知识库工作流

每天和 ChatGPT、Claude、DeepSeek 对话产生的优质方案，如果不及时归档，几天后就再也翻不到了。

## 一、先统一输入格式

无论你在哪家模型聊出结果，建议用统一的前置属性记录来源与日期：

- **ChatVault**：一键把导出的 \`conversations.json\` 转成 Obsidian Markdown；
- **MarkCard 墨卡**：把精选笔记直接转成微信公众号富文本或小红书配图。

> 工具之间互相打通，才能真正形成沉淀，而不是收藏吃灰。

## 二、为什么坚持「本地优先」？

你的聊天记录和未发布文章草稿往往包含真实项目架构和个人思考。把解析与排版全部留在本地浏览器内存中执行，既零延迟，又不用担心隐私泄露。`,
};

const state = {
  mode: "wechat",
  themeId: "tech-blue",
  ratioId: "3:4",
  license: null,
  selectedCardIdx: 0,
  renderedCards: [],
};

const els = {
  mdInput: document.getElementById("mdInput"),
  authorInput: document.getElementById("authorInput"),
  charCount: document.getElementById("charCount"),
  tabWechat: document.getElementById("tabWechat"),
  tabCards: document.getElementById("tabCards"),
  themeSelect: document.getElementById("themeSelect"),
  ratioSelect: document.getElementById("ratioSelect"),
  copyWechatBtn: document.getElementById("copyWechatBtn"),
  exportSingleBtn: document.getElementById("exportSingleBtn"),
  exportZipBtn: document.getElementById("exportZipBtn"),
  wechatPanel: document.getElementById("wechatPanel"),
  wechatPreview: document.getElementById("wechatPreview"),
  cardsPanel: document.getElementById("cardsPanel"),
  cardsHint: document.getElementById("cardsHint"),
  cardsGrid: document.getElementById("cardsGrid"),
  proBadge: document.getElementById("proBadge"),
  unlockBtn: document.getElementById("unlockBtn"),
  proModal: document.getElementById("proModal"),
  closeProModalBtn: document.getElementById("closeProModalBtn"),
  licenseInput: document.getElementById("licenseInput"),
  activateSubmitBtn: document.getElementById("activateSubmitBtn"),
  activateStatus: document.getElementById("activateStatus"),
  activeKeyCard: document.getElementById("activeKeyCard"),
  activeKeyDisplay: document.getElementById("activeKeyDisplay"),
  activeDevicesDisplay: document.getElementById("activeDevicesDisplay"),
  copyKeyBtn: document.getElementById("copyKeyBtn"),
  toast: document.getElementById("toast"),
};

function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => els.toast.classList.remove("show"), 2600);
}

function getDeviceId() {
  let id = localStorage.getItem(STORAGE_DEVICE_KEY);
  if (!id) {
    const buf = new Uint8Array(12);
    crypto.getRandomValues(buf);
    id = "web-" + Array.from(buf, (b) => b.toString(16).padStart(2, "0")).join("");
    localStorage.setItem(STORAGE_DEVICE_KEY, id);
  }
  return id;
}

function isPro() {
  return Boolean(state.license?.license_key && state.license?.token);
}

function refreshProUI() {
  if (isPro()) {
    els.proBadge.textContent = "Pro 全工坊已激活";
    els.proBadge.classList.add("pro");
    els.unlockBtn.textContent = "查看授权 / 设备";
    els.activeKeyCard.style.display = "flex";
    els.activeKeyDisplay.textContent = state.license.license_key;
    els.activeDevicesDisplay.textContent = `当前已绑定 ${state.license.bound_devices || 1} / ${
      state.license.max_devices || 3
    } 台设备（ChatVault 与 MarkCard 通用）`;
  } else {
    els.proBadge.textContent = "免费开源版";
    els.proBadge.classList.remove("pro");
    els.unlockBtn.textContent = "解锁全工坊 Pro（早鸟29元）";
    els.activeKeyCard.style.display = "none";
  }
}

async function restoreLicense() {
  try {
    const raw = localStorage.getItem(STORAGE_LICENSE_KEY);
    if (!raw) return refreshProUI();
    const parsed = JSON.parse(raw);
    if (!parsed?.license_key) return refreshProUI();
    state.license = parsed;
    refreshProUI();

    const resp = await fetch("/api/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        license_key: parsed.license_key,
        product: PRODUCT_ID,
        device_id: getDeviceId(),
      }),
    });
    if (resp.ok) {
      const data = await resp.json();
      if (data?.valid) {
        state.license = { ...parsed, bound_devices: data.bound_devices, max_devices: data.max_devices };
        localStorage.setItem(STORAGE_LICENSE_KEY, JSON.stringify(state.license));
        refreshProUI();
      } else {
        localStorage.removeItem(STORAGE_LICENSE_KEY);
        state.license = null;
        refreshProUI();
      }
    }
  } catch {
    refreshProUI();
  }
}

function requirePro(msg) {
  if (isPro()) return true;
  els.proModal.classList.add("open");
  els.activateStatus.textContent = msg || "该主题或导出功能属于全工坊 Pro（早鸟 29 元永久买断），购买后填订单号 0 秒激活。";
  els.activateStatus.className = "status-msg";
  return false;
}

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function inlineStyled(text, theme) {
  let s = esc(text);
  s = s.replace(
    /`([^`]+)`/g,
    `<code style="background:${theme.accentSoft};color:${theme.accent};padding:2px 6px;border-radius:4px;font-family:Menlo,Consolas,monospace;font-size:13px;">$1</code>`
  );
  s = s.replace(/\*\*([^*]+)\*\*/g, `<strong style="color:${theme.title};font-weight:700;">$1</strong>`);
  s = s.replace(/\*([^*]+)\*/g, `<em>$1</em>`);
  s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, `<a href="$2" style="color:${theme.accent};text-decoration:underline;">$1</a>`);
  return s;
}

function renderWechatHtml(mdText, theme) {
  const codeBlocks = [];
  const cleaned = String(mdText || "").replace(/```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g, (_, lang, code) => {
    const idx = codeBlocks.length;
    const bg = theme.paperBg === "#0f172a" ? "#090e1a" : "#f8fafc";
    const fg = theme.paperBg === "#0f172a" ? "#e2e8f0" : "#0f172a";
    codeBlocks.push(
      `<pre style="background:${bg};color:${fg};border:1px solid ${theme.cardBorder};border-radius:8px;padding:12px 14px;overflow-x:auto;font-family:Menlo,Consolas,monospace;font-size:13px;line-height:1.55;margin:14px 0;"><code>${esc(
        code.replace(/\n$/, "")
      )}</code></pre>`
    );
    return `\n@@CODE_${idx}@@\n`;
  });

  const lines = cleaned.split("\n");
  let out = "";
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const tr = line.trim();
    if (!tr) {
      i++;
      continue;
    }
    if (/^---+$/.test(tr)) {
      out += `<hr style="border:none;border-top:1px dashed ${theme.cardBorder};margin:22px 0;" />`;
      i++;
      continue;
    }
    const cm = tr.match(/^@@CODE_(\d+)@@$/);
    if (cm) {
      out += codeBlocks[Number(cm[1])] || "";
      i++;
      continue;
    }
    const hm = tr.match(/^(#{1,3})\s+(.+)$/);
    if (hm) {
      const lv = hm[1].length;
      if (lv === 1) {
        out += `<h1 style="font-size:21px;line-height:1.4;color:${theme.title};margin:8px 0 16px;padding-bottom:10px;border-bottom:2px solid ${theme.accent};">${inlineStyled(
          hm[2],
          theme
        )}</h1>`;
      } else if (lv === 2) {
        out += `<h2 style="font-size:17px;line-height:1.45;color:${theme.title};margin:20px 0 10px;padding-left:10px;border-left:4px solid ${theme.accent};">${inlineStyled(
          hm[2],
          theme
        )}</h2>`;
      } else {
        out += `<h3 style="font-size:15.5px;color:${theme.accent};margin:16px 0 8px;">${inlineStyled(hm[2], theme)}</h3>`;
      }
      i++;
      continue;
    }
    if (tr.startsWith(">")) {
      const qLines = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        qLines.push(inlineStyled(lines[i].trim().replace(/^>\s?/, ""), theme));
        i++;
      }
      out += `<blockquote style="margin:14px 0;padding:12px 14px;background:${theme.accentSoft};border-left:4px solid ${theme.accent};border-radius:0 8px 8px 0;color:${theme.text};font-size:14.5px;line-height:1.7;">${qLines.join(
        "<br/>"
      )}</blockquote>`;
      continue;
    }
    if (/^[-*+]\s+/.test(tr)) {
      const items = [];
      while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        items.push(`<li style="margin:6px 0;">${inlineStyled(lines[i].trim().replace(/^[-*+]\s+/, ""), theme)}</li>`);
        i++;
      }
      out += `<ul style="margin:12px 0;padding-left:22px;color:${theme.text};font-size:15px;line-height:1.75;">${items.join("")}</ul>`;
      continue;
    }
    if (/^\d+\.\s+/.test(tr)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(`<li style="margin:6px 0;">${inlineStyled(lines[i].trim().replace(/^\d+\.\s+/, ""), theme)}</li>`);
        i++;
      }
      out += `<ol style="margin:12px 0;padding-left:22px;color:${theme.text};font-size:15px;line-height:1.75;">${items.join("")}</ol>`;
      continue;
    }
    const pLines = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^---+$/.test(lines[i].trim()) &&
      !/^@@CODE_\d+@@$/.test(lines[i].trim()) &&
      !/^(#{1,3})\s+/.test(lines[i].trim()) &&
      !lines[i].trim().startsWith(">") &&
      !/^[-*+]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      pLines.push(inlineStyled(lines[i].trim(), theme));
      i++;
    }
    out += `<p style="margin:0 0 14px;color:${theme.text};font-size:15px;line-height:1.8;">${pLines.join("<br/>")}</p>`;
  }

  return `<section style="background:${theme.paperBg};color:${theme.text};padding:4px 2px;font-family:-apple-system,BlinkMacSystemFont,'PingFang SC','Microsoft YaHei',sans-serif;">${out}</section>`;
}

// -------- Multi-page Canvas Card Renderer --------

function splitPages(mdText) {
  const parts = String(mdText || "")
    .split(/^\s*---\s*$/m)
    .map((p) => p.trim())
    .filter(Boolean);
  return parts.length ? parts : ["（请输入正文内容）"];
}

function stripInlineTokens(s) {
  return String(s || "")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, "$1");
}

function wrapLines(ctx, text, maxW) {
  const lines = [];
  let cur = "";
  for (const ch of text) {
    const next = cur + ch;
    if (ctx.measureText(next).width > maxW && cur) {
      lines.push(cur);
      cur = ch;
    } else {
      cur = next;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

function parseCardBlocks(pageMd) {
  const blocks = [];
  const clean = pageMd.replace(/```[a-zA-Z0-9_-]*\n([\s\S]*?)```/g, (_, code) => {
    blocks.push({ type: "code", text: code.replace(/\n$/, "") });
    return "";
  });

  const lines = clean.split("\n");
  for (const raw of lines) {
    const tr = raw.trim();
    if (!tr) continue;
    const hm = tr.match(/^(#{1,3})\s+(.+)$/);
    if (hm) {
      blocks.push({ type: hm[1].length === 1 ? "h1" : "h2", text: stripInlineTokens(hm[2]) });
    } else if (tr.startsWith(">")) {
      blocks.push({ type: "quote", text: stripInlineTokens(tr.replace(/^>\s?/, "")) });
    } else if (/^[-*+]\s+/.test(tr)) {
      blocks.push({ type: "li", text: "• " + stripInlineTokens(tr.replace(/^[-*+]\s+/, "")) });
    } else if (/^\d+\.\s+/.test(tr)) {
      blocks.push({ type: "li", text: stripInlineTokens(tr) });
    } else {
      blocks.push({ type: "p", text: stripInlineTokens(tr) });
    }
  }
  return blocks;
}

function renderCardDataUrl(pageMd, pageIdx, totalPages, theme, ratio, authorName, watermark) {
  const scale = 2;
  const W = ratio.w;
  const H = ratio.h;
  const canvas = document.createElement("canvas");
  canvas.width = W * scale;
  canvas.height = H * scale;
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);

  // Outer frame background
  ctx.fillStyle = theme.cardBg;
  ctx.fillRect(0, 0, W, H);

  const pad = 44;
  const cardX = pad;
  const cardY = pad;
  const cardW = W - pad * 2;
  const cardH = H - pad * 2;

  ctx.fillStyle = theme.cardPanel;
  ctx.strokeStyle = theme.cardBorder;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, 24);
  ctx.fill();
  ctx.stroke();

  // Top header bar inside card
  ctx.fillStyle = theme.accent;
  ctx.fillRect(cardX + 36, cardY + 34, 6, 26);

  ctx.fillStyle = theme.muted;
  ctx.font = "bold 22px system-ui, -apple-system, sans-serif";
  ctx.fillText(authorName || "轻刃工具工坊", cardX + 54, cardY + 55);

  ctx.textAlign = "right";
  ctx.fillStyle = theme.accent;
  ctx.fillText(`${pageIdx + 1} / ${totalPages}`, cardX + cardW - 36, cardY + 55);
  ctx.textAlign = "left";

  // Divider
  ctx.strokeStyle = theme.cardBorder;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cardX + 36, cardY + 78);
  ctx.lineTo(cardX + cardW - 36, cardY + 78);
  ctx.stroke();

  const innerX = cardX + 40;
  const maxW = cardW - 80;
  const bottomLimit = cardY + cardH - 74;
  let y = cardY + 128;

  const blocks = parseCardBlocks(pageMd);
  for (const blk of blocks) {
    if (y > bottomLimit) break;

    if (blk.type === "h1") {
      ctx.fillStyle = theme.title;
      ctx.font = "bold 40px system-ui, -apple-system, sans-serif";
      const lines = wrapLines(ctx, blk.text, maxW);
      for (const l of lines) {
        if (y > bottomLimit) break;
        ctx.fillText(l, innerX, y);
        y += 54;
      }
      y += 14;
    } else if (blk.type === "h2") {
      ctx.fillStyle = theme.accent;
      ctx.font = "bold 32px system-ui, -apple-system, sans-serif";
      const lines = wrapLines(ctx, blk.text, maxW);
      for (const l of lines) {
        if (y > bottomLimit) break;
        ctx.fillText(l, innerX, y);
        y += 44;
      }
      y += 10;
    } else if (blk.type === "quote") {
      ctx.font = "26px system-ui, -apple-system, sans-serif";
      const lines = wrapLines(ctx, blk.text, maxW - 40);
      const qh = lines.length * 40 + 28;
      if (y - 26 + qh > bottomLimit) break;
      ctx.fillStyle = theme.accentSoft;
      ctx.beginPath();
      ctx.roundRect(innerX, y - 26, maxW, qh, 12);
      ctx.fill();
      ctx.fillStyle = theme.accent;
      ctx.fillRect(innerX, y - 26, 6, qh);
      ctx.fillStyle = theme.text;
      let qy = y + 8;
      for (const l of lines) {
        ctx.fillText(l, innerX + 24, qy);
        qy += 40;
      }
      y += qh + 16;
    } else if (blk.type === "code") {
      ctx.font = "22px ui-monospace, Menlo, Consolas, monospace";
      const rawLines = blk.text.split("\n").flatMap((cl) => wrapLines(ctx, cl || " ", maxW - 36));
      const ch = rawLines.length * 34 + 28;
      if (y - 24 + ch > bottomLimit) break;
      ctx.fillStyle = theme.cardBg;
      ctx.strokeStyle = theme.cardBorder;
      ctx.beginPath();
      ctx.roundRect(innerX, y - 24, maxW, ch, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = theme.text;
      let cy = y + 8;
      for (const l of rawLines) {
        ctx.fillText(l, innerX + 18, cy);
        cy += 34;
      }
      y += ch + 16;
    } else {
      ctx.fillStyle = theme.text;
      ctx.font = "28px system-ui, -apple-system, sans-serif";
      const lines = wrapLines(ctx, blk.text, maxW);
      for (const l of lines) {
        if (y > bottomLimit) break;
        ctx.fillText(l, innerX, y);
        y += 44;
      }
      y += blk.type === "li" ? 8 : 14;
    }
  }

  if (watermark) {
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.rotate(-Math.PI / 6);
    ctx.fillStyle = "rgba(148, 163, 184, 0.24)";
    ctx.font = "bold 32px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("MarkCard 免费预览 · yueve-tools.pages.dev", 0, -140);
    ctx.fillText("MarkCard 免费预览 · yueve-tools.pages.dev", 0, 140);
    ctx.restore();
  }

  ctx.fillStyle = theme.muted;
  ctx.font = "20px system-ui, sans-serif";
  ctx.fillText("MarkCard 墨卡 · yueve-tools.pages.dev/markcard", cardX + 36, cardY + cardH - 28);

  return canvas.toDataURL("image/png");
}

// -------- Binary ZIP Builder (CRC32 Stored UTF-8) --------

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[i] = c >>> 0;
  }
  return t;
})();

function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function buildBinaryZip(files) {
  const enc = new TextEncoder();
  const locals = [];
  const centrals = [];
  let offset = 0;

  for (const f of files) {
    const nameBytes = enc.encode(f.name);
    const dataBytes = f.data;
    const crc = crc32(dataBytes);

    const lh = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(lh.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true);
    lv.setUint16(8, 0, true);
    lv.setUint16(10, 0, true);
    lv.setUint16(12, 0x5421, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, dataBytes.length, true);
    lv.setUint32(22, dataBytes.length, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    lh.set(nameBytes, 30);
    locals.push(lh, dataBytes);

    const ch = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(ch.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, 0, true);
    cv.setUint16(14, 0x5421, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, dataBytes.length, true);
    cv.setUint32(24, dataBytes.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    ch.set(nameBytes, 46);
    centrals.push(ch);
    offset += lh.length + dataBytes.length;
  }

  let cSize = 0;
  for (const c of centrals) cSize += c.length;
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(8, files.length, true);
  ev.setUint16(10, files.length, true);
  ev.setUint32(12, cSize, true);
  ev.setUint32(16, offset, true);

  return new Blob([...locals, ...centrals, eocd], { type: "application/zip" });
}

function dataUrlToUint8(dataUrl) {
  const b64 = dataUrl.split(",")[1];
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function renderAll() {
  const md = els.mdInput.value;
  const pages = splitPages(md);
  els.charCount.textContent = `${md.length} 字 · ${pages.length} 页`;

  const theme = THEMES[state.themeId] || THEMES["tech-blue"];
  if (state.mode === "wechat") {
    els.wechatPreview.style.background = theme.paperBg;
    els.wechatPreview.innerHTML = renderWechatHtml(md, theme);
  } else {
    const ratio = RATIOS[state.ratioId] || RATIOS["3:4"];
    const author = els.authorInput.value.trim() || "轻刃工具工坊";
    const watermark = !isPro();
    els.cardsHint.textContent = watermark
      ? `共 ${pages.length} 张卡片（免费版含轻水印，解锁全工坊 Pro 可去除水印、切换全部 6 套主题并一键打包 ZIP）`
      : `共 ${pages.length} 张 2x 高清无水印卡片（已激活 Pro）`;

    state.renderedCards = pages.map((pg, idx) =>
      renderCardDataUrl(pg, idx, pages.length, theme, ratio, author, watermark)
    );
    if (state.selectedCardIdx >= state.renderedCards.length) state.selectedCardIdx = 0;

    els.cardsGrid.innerHTML = state.renderedCards
      .map((url, idx) => {
        const sel = idx === state.selectedCardIdx ? " selected" : "";
        return `<div class="card-slot${sel}" data-idx="${idx}">
          <img src="${url}" alt="卡片第 ${idx + 1} 页" />
          <div class="card-slot-foot">
            <span>第 ${idx + 1} / ${state.renderedCards.length} 页</span>
            <button class="dl-one-btn" data-idx="${idx}" type="button">下载此页</button>
          </div>
        </div>`;
      })
      .join("");
  }
}

function switchMode(mode) {
  state.mode = mode;
  const isWechat = mode === "wechat";
  els.tabWechat.classList.toggle("active", isWechat);
  els.tabCards.classList.toggle("active", !isWechat);
  els.wechatPanel.style.display = isWechat ? "block" : "none";
  els.cardsPanel.style.display = isWechat ? "none" : "block";
  els.ratioSelect.style.display = isWechat ? "none" : "inline-block";
  els.copyWechatBtn.style.display = isWechat ? "inline-flex" : "none";
  els.exportSingleBtn.style.display = isWechat ? "none" : "inline-flex";
  els.exportZipBtn.style.display = isWechat ? "none" : "inline-flex";
  renderAll();
}

// -------- Event Bindings --------

els.mdInput.addEventListener("input", renderAll);
els.authorInput.addEventListener("input", renderAll);
els.tabWechat.addEventListener("click", () => switchMode("wechat"));
els.tabCards.addEventListener("click", () => switchMode("cards"));

document.querySelectorAll(".tpl-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.getAttribute("data-tpl");
    if (TEMPLATES[key]) {
      els.mdInput.value = TEMPLATES[key];
      renderAll();
      showToast("已载入示例文本");
    }
  });
});

els.themeSelect.addEventListener("change", (e) => {
  const chosen = e.target.value;
  if (!THEMES[chosen]?.free && !requirePro("该高级配色主题需要 Pro 永久授权")) {
    els.themeSelect.value = state.themeId;
    return;
  }
  state.themeId = chosen;
  renderAll();
});

els.ratioSelect.addEventListener("change", (e) => {
  const chosen = e.target.value;
  if (!RATIOS[chosen]?.free && !requirePro("1:1 与 9:16 比例需要 Pro 永久授权")) {
    els.ratioSelect.value = state.ratioId;
    return;
  }
  state.ratioId = chosen;
  renderAll();
});

els.copyWechatBtn.addEventListener("click", async () => {
  const htmlContent = els.wechatPreview.innerHTML;
  const plainText = els.wechatPreview.innerText;
  try {
    if (navigator.clipboard && window.ClipboardItem) {
      await navigator.clipboard.write([
        new ClipboardItem({
          "text/html": new Blob([htmlContent], { type: "text/html" }),
          "text/plain": new Blob([plainText], { type: "text/plain" }),
        }),
      ]);
      showToast("已复制带样式富文本，可直接粘贴进微信公众号编辑器");
      return;
    }
  } catch {
    // Fallback below
  }
  const range = document.createRange();
  range.selectNodeContents(els.wechatPreview);
  const sel = window.getSelection();
  sel.removeAllRanges();
  sel.addRange(range);
  document.execCommand("copy");
  sel.removeAllRanges();
  showToast("已复制排版内容到剪贴板");
});

function downloadDataUrl(url, filename) {
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

els.cardsGrid.addEventListener("click", (e) => {
  const dlBtn = e.target.closest(".dl-one-btn");
  if (dlBtn) {
    const idx = Number(dlBtn.getAttribute("data-idx"));
    downloadDataUrl(state.renderedCards[idx], `markcard-page-${idx + 1}.png`);
    showToast(`正在下载第 ${idx + 1} 张卡片`);
    return;
  }
  const slot = e.target.closest(".card-slot");
  if (slot) {
    state.selectedCardIdx = Number(slot.getAttribute("data-idx"));
    els.cardsGrid.querySelectorAll(".card-slot").forEach((el, i) => el.classList.toggle("selected", i === state.selectedCardIdx));
  }
});

els.exportSingleBtn.addEventListener("click", () => {
  const url = state.renderedCards[state.selectedCardIdx];
  if (!url) return;
  downloadDataUrl(url, `markcard-page-${state.selectedCardIdx + 1}.png`);
  showToast(`已下载第 ${state.selectedCardIdx + 1} 张卡片`);
});

els.exportZipBtn.addEventListener("click", () => {
  if (!requirePro("一键打包全套多页高清无水印卡片 ZIP 属于全工坊 Pro 功能")) return;
  const files = state.renderedCards.map((url, idx) => ({
    name: `MarkCard_${String(idx + 1).padStart(2, "0")}.png`,
    data: dataUrlToUint8(url),
  }));
  const zipBlob = buildBinaryZip(files);
  const url = URL.createObjectURL(zipBlob);
  downloadDataUrl(url, `MarkCard_全套卡片_${Date.now()}.zip`);
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  showToast(`已打包导出 ${files.length} 张无水印高清卡片 (.zip)`);
});

els.unlockBtn.addEventListener("click", () => els.proModal.classList.add("open"));
els.closeProModalBtn.addEventListener("click", () => els.proModal.classList.remove("open"));
els.copyKeyBtn.addEventListener("click", async () => {
  if (!state.license?.license_key) return;
  await navigator.clipboard.writeText(state.license.license_key);
  showToast("已复制你的专属激活码");
});

els.activateSubmitBtn.addEventListener("click", async () => {
  const code = els.licenseInput.value.trim();
  if (!code) {
    els.activateStatus.textContent = "请输入爱发电订单号或 YV- 激活码";
    els.activateStatus.className = "status-msg err";
    return;
  }
  els.activateSubmitBtn.disabled = true;
  els.activateStatus.textContent = "正在核验订单并签发授权…";
  els.activateStatus.className = "status-msg";
  try {
    const resp = await fetch("/api/activate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, product: PRODUCT_ID, device_id: getDeviceId() }),
    });
    const data = await resp.json();
    if (!resp.ok || !data?.ok) {
      els.activateStatus.textContent = `激活失败：${data?.error || resp.status}`;
      els.activateStatus.className = "status-msg err";
      return;
    }
    state.license = {
      license_key: data.license_key,
      token: data.token,
      product: data.product,
      bound_devices: data.bound_devices,
      max_devices: data.max_devices,
    };
    localStorage.setItem(STORAGE_LICENSE_KEY, JSON.stringify(state.license));
    els.licenseInput.value = "";
    refreshProUI();
    renderAll();
    els.activateStatus.textContent = `激活成功！全工坊 Pro 已生效（激活码：${data.license_key}）`;
    els.activateStatus.className = "status-msg ok";
    showToast("全工坊 Pro 激活成功！");
  } catch {
    els.activateStatus.textContent = "网络请求失败，请检查网络连接";
    els.activateStatus.className = "status-msg err";
  } finally {
    els.activateSubmitBtn.disabled = false;
  }
});

// Boot
els.mdInput.value = TEMPLATES.xhs;
restoreLicense();
renderAll();
