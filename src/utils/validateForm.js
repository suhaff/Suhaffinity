// Checks every required field and shows the browser's message bubble on the
// first problem. Unlike the built-in check, spaces alone count as empty.
// Use with `noValidate` on the form; set each field's wording with `data-error`.
export function validateForm(form) {
  for (const field of form.elements) {
    if (!field.required) continue;

    field.setCustomValidity("");
    if (!field.value.trim() || !field.validity.valid) {
      field.setCustomValidity(
        field.dataset.error || "Please fill out this field."
      );
      field.addEventListener("input", () => field.setCustomValidity(""), {
        once: true,
      });
    }
  }

  return form.reportValidity();
}
