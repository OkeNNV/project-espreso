document.querySelectorAll("[data-role-form]").forEach((form) => {
    const select = form.querySelector("select");
    const initial = select.value;
    form.classList.add("is-armed");
    select.addEventListener("change", () => {
        form.classList.toggle("is-dirty", select.value !== initial);
    });
});

function syncQty(box, hitLimit = false) {
    const input = box.querySelector("input");
    const min = input.min !== "" ? Number(input.min) : 0;
    const max = input.max !== "" ? Number(input.max) : Infinity;
    const value = Number(input.value);
    const [minus, plus] = box.querySelectorAll("button");

    minus.classList.toggle("is-maxed", value <= min);
    plus.classList.toggle("is-maxed", value >= max);
    minus.setAttribute("aria-disabled", String(value <= min));
    plus.setAttribute("aria-disabled", String(value >= max));

    const hint = box.closest("form")?.querySelector("[data-qty-hint]");
    if (!hint) return;
    if (hint.dataset.baseText === undefined) {
        hint.dataset.baseText = hint.textContent;
        hint.dataset.baseHidden = hint.hidden ? "1" : "";
    }
    if (hitLimit) {
        hint.textContent = `Це максимум — у наявності ${max} шт.`;
        hint.hidden = false;
        hint.classList.add("is-limit");
    } else {
        hint.textContent = hint.dataset.baseText;
        hint.hidden = Boolean(hint.dataset.baseHidden);
        hint.classList.remove("is-limit");
    }
}

document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-qty-step]");
    if (!btn) return;
    const box = btn.closest(".qty");
    const input = box.querySelector("input");
    const min = input.min !== "" ? Number(input.min) : 0;
    const max = input.max !== "" ? Number(input.max) : Infinity;
    const step = Number(btn.dataset.qtyStep);
    const next = (parseInt(input.value, 10) || 0) + step;

    input.value = Math.min(max, Math.max(min, next));
    syncQty(box, step > 0 && next >= max);
    input.dispatchEvent(new Event("change", {bubbles: true}));
});

document.addEventListener("change", (e) => {
    const input = e.target.closest?.(".qty input");
    if (!input || e.isTrusted === false) return;
    const min = input.min !== "" ? Number(input.min) : 0;
    const max = input.max !== "" ? Number(input.max) : Infinity;
    const raw = parseInt(input.value, 10) || min;
    input.value = Math.min(max, Math.max(min, raw));
    syncQty(input.closest(".qty"), raw >= max);
});