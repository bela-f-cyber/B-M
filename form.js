// Üzenet küldése e-mailbe a Web3Forms szolgáltatáson keresztül.
// Minden ".mail-form" űrlap ezt használja (kapcsolat + szolgáltatás oldalak).
// data-topic az űrlapon: ebből látszik az e-mailben, honnan jött az üzenet.
const WEB3FORMS_KEY = 'ddfd3d9f-bc91-4d43-b451-639258b1597c';

document.querySelectorAll('.mail-form').forEach(function (form) {
  const box = form.closest('.form-box');
  const btn = form.querySelector('button[type="submit"]');
  const error = form.querySelector('.form-error');
  const btnText = btn.textContent;

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    btn.disabled = true;
    btn.textContent = 'Sending...';
    error.hidden = true;

    const data = Object.fromEntries(new FormData(form));
    const topic = form.dataset.topic;
    data.access_key = WEB3FORMS_KEY;
    data.subject = topic
      ? 'New ' + topic + ' inquiry from ' + data.name
      : 'New message from your website: ' + data.name;
    if (topic) data.service = topic;
    data.replyto = data.email;

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(data)
      });
      const result = await res.json();
      if (!result.success) throw new Error(result.message);

      // Siker: űrlap el, köszönő üzenet be
      form.hidden = true;
      box.querySelectorAll('.hide-on-sent').forEach(function (el) {
        el.hidden = true;
      });
      box.querySelector('.thanks').hidden = false;
    } catch (err) {
      error.hidden = false;
      btn.disabled = false;
      btn.textContent = btnText;
    }
  });
});
