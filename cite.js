// Copy button of the BibTeX card. Without clipboard access it selects the text instead.
(() => {
  const card = document.querySelector('.bibtex');
  if (!card) return;
  const button = card.querySelector('button');
  const status = card.querySelector('[role="status"]');
  const code = card.querySelector('code');
  const mac = /Mac|iPhone|iPad/.test(navigator.platform);
  let timer = 0;

  const hint = button.querySelector('span');

  const show = (copied, text, message, ms) => {
    clearTimeout(timer);
    button.classList.toggle('copied', copied);
    hint.textContent = text;
    status.textContent = message;
    timer = setTimeout(() => {
      button.classList.remove('copied');
      hint.textContent = '';
      status.textContent = '';
    }, ms);
  };

  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      show(true, '', 'Citation copied', 2000);
    } catch {
      getSelection().selectAllChildren(code);
      const label = `Press ${mac ? 'Cmd' : 'Ctrl'}+C`;
      show(false, label, `Citation selected. ${label} to copy it.`, 8000);
    }
  });
  button.hidden = false;
})();
