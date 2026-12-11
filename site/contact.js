const ids = { "en": "96598a1f-2cfd-40c3-acdc-9e1009a6bfa2", "el": "8f81a533-28d8-4a89-b28e-74d2f618084a" };
// IDs are set only from the verified Wix seed result.
export async function mountContact() {
    const host = document.getElementById('wix-contact');
    const language = document.documentElement.lang === 'el' ? 'el' : 'en';
    const formId = ids[language];
    if (!host || !formId)
        return;
    const { createFormStore, FORM_ERROR } = await import('./js/wix/form-store.js');
    const store = createFormStore({ formId });
    let renderedTargets = '';
    let form = null;
    const element = (tag, text) => {
        const node = document.createElement(tag);
        if (text)
            node.textContent = text;
        return node;
    };
    const render = () => {
        const state = store.getState();
        if (state.outcome) {
            if (state.outcome.url) {
                window.location.assign(state.outcome.url);
                return;
            }
            host.replaceChildren(element('p', state.outcome.message || (language === 'en' ? 'Thank you for your submission.' : 'Σας ευχαριστούμε για την υποβολή σας.')));
            return;
        }
        if (!state.form) {
            if (state.errors[FORM_ERROR])
                host.replaceChildren(element('p', state.errors[FORM_ERROR]));
            return;
        }
        if (state.closed) {
            host.replaceChildren(element('p', state.form.disabledMessage));
            return;
        }
        const fields = state.form.fields;
        const signature = fields.map(f => `${f.target}:${f.required}:${f.label}`).join('|');
        if (signature !== renderedTargets) {
            renderedTargets = signature;
            form = element('form');
            form.className = 'contact-form';
            form.noValidate = true;
            form.addEventListener('submit', event => { void store.submit(event); });
            for (const field of fields) {
                const wrapper = element('div');
                const label = element('label', field.label + (field.required && field.control !== 'checkbox' ? ' *' : ''));
                label.htmlFor = `field-${field.target}`;
                const input = field.control === 'textarea' ? element('textarea') : field.control === 'select' ? element('select') : element('input');
                input.name = field.target;
                input.id = `field-${field.target}`;
                input.required = field.required;
                input.disabled = field.readOnly;
                input.setAttribute('aria-describedby', `err-${field.target}`);
                if (input instanceof HTMLInputElement) {
                    input.type = { email: 'email', checkbox: 'checkbox', phone: 'tel', number: 'number', date: 'date', url: 'url' }[field.control] || 'text';
                    if (input.type === 'checkbox') {
                        input.checked = !!state.values[field.target];
                        label.className = 'check';
                    }
                    else {
                        input.value = String(state.values[field.target] ?? '');
                        input.autocomplete = field.control === 'email' ? 'email' : field.control === 'text' ? 'name' : 'off';
                    }
                }
                else if (input instanceof HTMLSelectElement) {
                    for (const choice of field.choices) {
                        const option = element('option', choice.label);
                        option.value = choice.value;
                        input.append(option);
                    }
                    input.value = String(state.values[field.target] ?? '');
                }
                else
                    input.value = String(state.values[field.target] ?? '');
                if ('placeholder' in input && field.placeholder)
                    input.placeholder = field.placeholder;
                input.addEventListener('input', () => store.setValue(field.target, input instanceof HTMLInputElement && input.type === 'checkbox' ? input.checked : input.value));
                input.addEventListener('blur', () => store.validate(field.target));
                if (field.control === 'checkbox') {
                    const privacyText = language === 'el' ? 'Πολιτική Απορρήτου' : 'Privacy Policy';
                    const privacyIndex = field.label.lastIndexOf(privacyText);
                    if (privacyIndex >= 0) {
                        const link = element('a', privacyText);
                        link.href = language === 'el' ? '/el/politiki-aporritou/index.html' : '/en/privacy-policy/index.html';
                        link.className = 'consent-privacy-link';
                        const copy = element('span');
                        copy.className = 'consent-copy';
                        copy.append(document.createTextNode(field.label.slice(0, privacyIndex)), link, document.createTextNode(field.label.slice(privacyIndex + privacyText.length)));
                        label.replaceChildren(copy);
                    }
                    label.prepend(input);
                    wrapper.append(label);
                }
                else
                    wrapper.append(label, input);
                if (field.description)
                    wrapper.append(element('p', field.description));
                const error = element('p');
                error.id = `err-${field.target}`;
                error.className = 'error';
                wrapper.append(error);
                form.append(wrapper);
            }
            const error = element('p');
            error.className = 'error';
            error.dataset.formError = 'true';
            error.setAttribute('role', 'alert');
            form.append(error);
            const submit = element('button');
            submit.type = 'submit';
            submit.className = 'button grid-button';
            const origin=e=>{const r=submit.getBoundingClientRect();submit.style.setProperty('--bx',(e.clientX-r.left)+'px');submit.style.setProperty('--by',(e.clientY-r.top)+'px');submit.style.setProperty('--reach',Math.hypot(r.width,r.height)+'px')};
            submit.addEventListener('pointerenter',e=>{submit.classList.remove('leaving');origin(e)});submit.addEventListener('pointerleave',e=>{origin(e);submit.classList.add('leaving')});
            submit.append(element('span', state.form.submitText || (language === 'en' ? 'Send message' : 'Αποστολή μηνύματος')), Object.assign(element('img'),{src:'/assets/link-mark.svg',alt:'',className:'link-mark'}));
            form.append(submit);
            host.replaceChildren(form);
        }
        if (!form)
            return;
        for (const field of fields) {
            document.getElementById(`field-${field.target}`)?.setAttribute('aria-invalid', String(!!state.errors[field.target]));
            const error = document.getElementById(`err-${field.target}`);
            if (error)
                error.textContent = state.errors[field.target] || '';
        }
        form.querySelector('[data-form-error]').textContent = state.errors[FORM_ERROR] || '';
        form.querySelector('button[type=submit]').disabled = state.loading;
    };
    store.subscribe(render);
    store.start();
    render();
    window.addEventListener('pagehide', () => store.stop(), { once: true });
}
mountContact();
