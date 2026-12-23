(function () {
  var toggle = document.getElementById("menu-toggle");
  var drawer = document.getElementById("mobile-drawer");
  if (toggle && drawer) {
    toggle.addEventListener("click", function () {
      var open = drawer.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  // Back to top button
  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "back-top";
  btn.setAttribute("aria-label", "返回顶部");
  btn.textContent = "↑ 顶部";
  document.body.appendChild(btn);

  window.addEventListener("scroll", function () {
    if (window.scrollY > 360) btn.classList.add("show");
    else btn.classList.remove("show");
  }, { passive: true });

  btn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Professional Contact Modal (Gmail & Telegram)
  var GMAIL = "xintangtang888@gmail.com";
  var TG_HANDLE = "@xintangtang";
  var TG_URL = "https://t.me/xintangtang";

  var backdrop = null;

  function ensureModal() {
    if (backdrop) return backdrop;
    backdrop = document.createElement("div");
    backdrop.className = "contact-modal-backdrop";
    backdrop.id = "contact-modal";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-labelledby", "contact-modal-title");
    backdrop.innerHTML =
      '<div class="contact-modal">' +
        '<div class="contact-modal-head">' +
          '<div>' +
            '<span class="contact-modal-kicker">Contact Us · 官方联络</span>' +
            '<h2 id="contact-modal-title">联络我们</h2>' +
          '</div>' +
          '<button type="button" class="contact-modal-close" aria-label="关闭窗口" data-close-contact>×</button>' +
        '</div>' +
        '<p class="contact-modal-desc">如遇商务合作、机场资料更新、内容勘误、收录申请或使用疑问，欢迎通过以下官方渠道联系我们，我们将尽快回复。</p>' +
        '<div class="contact-channel-list">' +
          '<div class="contact-channel-card gmail">' +
            '<div class="contact-channel-info">' +
              '<strong>Gmail 官方邮箱</strong>' +
              '<code>' + GMAIL + '</code>' +
            '</div>' +
            '<div class="contact-channel-actions">' +
              '<a class="btn btn-sm contact-btn-gmail" href="mailto:' + GMAIL + '">发送邮件</a>' +
              '<button type="button" class="btn btn-sm btn-ghost" data-copy="' + GMAIL + '">复制邮箱</button>' +
            '</div>' +
          '</div>' +
          '<div class="contact-channel-card telegram">' +
            '<div class="contact-channel-info">' +
              '<strong>Telegram 官方账号</strong>' +
              '<code>' + TG_HANDLE + '</code>' +
            '</div>' +
            '<div class="contact-channel-actions">' +
              '<a class="btn btn-sm contact-btn-tg" href="' + TG_URL + '" target="_blank" rel="noopener noreferrer nofollow">打开 Telegram</a>' +
              '<button type="button" class="btn btn-sm btn-ghost" data-copy="' + TG_HANDLE + '">复制账号</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="contact-modal-foot">' +
          '<span>请谨防冒充账号，以本弹窗公示信息为准。</span>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-close-contact>关闭</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(backdrop);

    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop || e.target.closest("[data-close-contact]")) {
        closeModal();
        return;
      }
      var copyBtn = e.target.closest("[data-copy]");
      if (copyBtn) {
        var val = copyBtn.getAttribute("data-copy");
        var orig = copyBtn.textContent;
        function done() {
          copyBtn.textContent = "已复制 ✓";
          setTimeout(function () { copyBtn.textContent = orig; }, 1500);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(val).then(done).catch(function () { fallbackCopy(val); done(); });
        } else {
          fallbackCopy(val);
          done();
        }
      }
    });

    return backdrop;
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
  }

  function openModal() {
    var m = ensureModal();
    m.classList.add("is-open");
    var closeBtn = m.querySelector(".contact-modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (backdrop) backdrop.classList.remove("is-open");
  }

  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-open-contact]")) {
      e.preventDefault();
      openModal();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
  });
})();
