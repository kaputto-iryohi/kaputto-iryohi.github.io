// スマホの画面の下に出す、App Storeへの小さな案内
(() => {
  // iPhone専用アプリなので、Androidでは出さない。一度閉じたら、そのあいだは出さない
  if (/Android/i.test(navigator.userAgent)) return;
  const KEY = "appbar-closed";
  try { if (sessionStorage.getItem(KEY)) return; } catch {}

  const base = document.currentScript.src.replace(/site\.js.*$/, "");
  const bar = document.createElement("aside");
  bar.className = "appbar";
  bar.setAttribute("aria-label", "アプリの案内");
  bar.inert = true;
  bar.innerHTML = `
    <button type="button" aria-label="案内を閉じる">×</button>
    <img src="${base}icon.png" width="40" height="40" alt="">
    <p><b>かぷっと医療費</b>レシートを撮るだけ・無料</p>
    <a href="https://apps.apple.com/jp/app/id6835277526">App Store</a>`;
  document.body.append(bar);

  // 本文の中のダウンロードボタンやフッターが見えているあいだは、重ならないように隠す
  const seen = new Set();
  let typing = false;
  const update = () => {
    const show = scrollY > innerHeight * 0.8 && !seen.size && !typing;
    bar.classList.toggle("show", show);
    bar.inert = !show;
  };
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target));
    update();
  });
  document.querySelectorAll("main .btn, footer").forEach(el => io.observe(el));
  addEventListener("scroll", update, { passive: true });
  // 計算ツールに入力しているあいだも隠す
  addEventListener("focusin", e => { typing = e.target.matches("input, select"); update(); });
  addEventListener("focusout", () => { typing = false; update(); });

  bar.querySelector("button").addEventListener("click", () => {
    try { sessionStorage.setItem(KEY, "1"); } catch {}
    bar.remove();
  });
})();
