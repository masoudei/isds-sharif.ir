const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_SEND_MS = 600;
const TIMEOUT_MS = 15000;

function init(section: HTMLElement) {
  const form = section.querySelector<HTMLFormElement>('[data-contact-form]');
  if (!form) return;


  const params = new URLSearchParams(window.location.search);
  const course = params.get('course')?.trim();
  if (course) {
    const courseTitle = params.get('title')?.trim() || course;
    const en = document.documentElement.lang === 'en';
    const label = en ? `“${courseTitle}” course` : `دورهٔ «${courseTitle}»`;
    const message = form.querySelector<HTMLTextAreaElement>('textarea[name="message"]');
    if (message && !message.value.trim()) {
      const consult = params.get('intent') === 'consult';
      message.value = en
        ? (consult ? `I’d like a consultation about registration for the ${label}.` : `I’d like to register for the ${label}.`)
        : (consult ? `درخواست مشاورهٔ ثبت‌نام برای ${label} را دارم.` : `می‌خواهم در ${label} ثبت‌نام کنم.`);
    }
  }

  const success = section.querySelector<HTMLElement>('[data-form-success]');
  const failure = section.querySelector<HTMLElement>('[data-form-failure]');
  const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const endpoint = form.dataset.endpoint?.trim() ?? '';
  const emailError = form.dataset.emailError ?? '';
  const fields = [...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input[name], textarea[name]')];

  let validated = false;
  let sending = false;

  form.noValidate = true;
  if (!endpoint) section.dataset.demo = '';

  const setState = (state: 'idle' | 'sending' | 'sent' | 'failed') => {
    section.dataset.form = state;
    if (submit) {
      submit.disabled = state === 'sending';
      submit.setAttribute('aria-busy', String(state === 'sending'));
    }
    if (success) success.hidden = state !== 'sent';
    if (failure) failure.hidden = state !== 'failed';
    form.hidden = state === 'sent';
  };

  const errorFor = (field: HTMLInputElement | HTMLTextAreaElement) => {
    const value = field.value.trim();
    if (field.required && !value) return field.dataset.error ?? '';
    if (field.type === 'email' && value && !EMAIL.test(value)) return emailError;
    return '';
  };

  const showError = (field: HTMLInputElement | HTMLTextAreaElement, message: string) => {
    const holder = section.querySelector<HTMLElement>(`#${CSS.escape(field.id)}-error`);
    field.setAttribute('aria-invalid', String(!!message));
    if (!holder) return;
    const text = holder.querySelector<HTMLElement>('[data-error-text]');
    if (text) text.textContent = message;
    holder.hidden = !message;
  };

  const validate = (field: HTMLInputElement | HTMLTextAreaElement) => {
    if (!validated) return;
    if (fields.includes(field)) showError(field, errorFor(field));
  };

  const send = async () => {
    if (!endpoint) {
      await new Promise((resolve) => setTimeout(resolve, MIN_SEND_MS));
      return true;
    }
    const payload = Object.fromEntries(fields.map((field) => [field.name, field.value.trim()]));
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const [response] = await Promise.all([
        fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
          signal: controller.signal,
        }),
        new Promise((resolve) => setTimeout(resolve, MIN_SEND_MS)),
      ]);
      return response.ok;
    } catch {
      return false;
    } finally {
      clearTimeout(timeout);
    }
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending) return;
    validated = true;

    const invalid = fields.filter((field) => {
      const message = errorFor(field);
      showError(field, message);
      return !!message;
    });
    if (invalid.length) {
      invalid[0].focus();
      return;
    }

    sending = true;
    setState('sending');
    const ok = await send();
    sending = false;
    setState(ok ? 'sent' : 'failed');
    if (ok) success?.focus();
    else submit?.focus();
  });

  form.addEventListener('input', (event) => validate(event.target as HTMLInputElement | HTMLTextAreaElement));

  section.addEventListener('click', (event) => {
    const action = (event.target as HTMLElement).closest<HTMLElement>('[data-form-retry], [data-form-reset]');
    if (!action) return;
    if (action.hasAttribute('data-form-retry')) {
      form.requestSubmit();
    } else {
      form.reset();
      validated = false;
      for (const field of fields) showError(field, '');
      setState('idle');
      fields[0]?.focus();
    }
  });
}

for (const section of document.querySelectorAll<HTMLElement>('[data-section]')) {
  if (section.querySelector('[data-contact-form]')) init(section);
}
