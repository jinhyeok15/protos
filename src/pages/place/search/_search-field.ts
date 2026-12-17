export function connectSearchField(root: HTMLElement) {
  const input = root.querySelector("input")!;
  const search = root.querySelector<HTMLButtonElement>("[data-search]")!;
  const clear = root.querySelector<HTMLButtonElement>("[data-clear]")!;
  const update = () => {
    search.disabled = clear.hidden = !input.value.trim();
  };
  input.addEventListener("input", update);
  clear.addEventListener("click", () => {
    input.value = "";
    update();
    input.focus();
  });
  update();
}
