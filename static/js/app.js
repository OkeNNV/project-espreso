document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-qty-step]");
    if (!btn) return;
    const input = btn.closest(".qty").querySelector("input");
    const min = input.min !== "" ? Number(input.min) : 0;
    const max = input.max !== "" ? Number(input.max) : Infinity;
    const next = (parseInt(input.value, 10) || 0) + Number(btn.dataset.qtyStep);
    input.value = Math.min(max, Math.max(min, next));
    input.dispatchEvent(new Event("change", {bubbles: true}));
});
document.querySelectorAll("[data-role-form]").forEach((form) => {
    const select = form.querySelector("select");
    const initial = select.value;
    form.classList.add("is-armed");
    select.addEventListener("change", () => {
        form.classList.toggle("is-dirty", select.value !== initial);
    });
});
 