const form = document.querySelector('#verificationForm');
const result = document.querySelector('#result');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const name = formData.get('fullName').toString().trim();
  const nsdId = formData.get('nsdId').toString().trim().toUpperCase();
  const method = formData.get('method');

  if (!name || !nsdId || !method) {
    result.className = 'result error';
    result.textContent = 'Please complete every field before submitting verification.';
    return;
  }

  const confidence = 92 + Math.floor(Math.random() * 8);
  result.className = 'result success';
  result.textContent = `${name} (${nsdId}) authenticated by ${method}. Demo confidence: ${confidence}%.`;
});
