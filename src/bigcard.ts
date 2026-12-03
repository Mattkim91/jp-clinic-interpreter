/** 여행 통역: show one Japanese line as large as the screen allows, to hold up to the other person. */

export function setupBigCard(): (text: string, reading: string) => void {
  const dialog = document.querySelector<HTMLDialogElement>("#big");
  if (!dialog) return () => {};
  let flipped = false;

  const fit = () => {
    const box = dialog.querySelector<HTMLElement>(".big-text");
    if (!box) return;
    // Largest size at which the whole line still fits.
    let low = 16;
    let high = 220;
    while (high - low > 2) {
      const size = (low + high) / 2;
      box.style.fontSize = `${size}px`;
      if (box.scrollHeight <= box.clientHeight && box.scrollWidth <= box.clientWidth) low = size;
      else high = size;
    }
    box.style.fontSize = `${low}px`;
  };

  dialog.addEventListener("click", (event) => {
    const hit = (event.target as HTMLElement).closest<HTMLElement>("[data-flip],[data-close]");
    if (!hit) return;
    if ("close" in hit.dataset) {
      dialog.close();
      return;
    }
    flipped = !flipped;
    dialog.classList.toggle("is-flipped", flipped);
  });
  window.addEventListener("resize", () => {
    if (dialog.open) fit();
  });

  return (text, reading) => {
    const safe = (value: string) => value.replace(/[&<>"']/g, (ch) => `&#${ch.charCodeAt(0)};`);
    dialog.innerHTML = `<p class="big-text" lang="ja">${safe(text)}</p><div class="big-bar"><span class="big-reading">${safe(reading)}</span><button type="button" class="big-btn" data-flip aria-label="화면 뒤집기">↻ 뒤집기</button><button type="button" class="big-btn" data-close>닫기</button></div>`;
    dialog.showModal();
    fit();
  };
}
