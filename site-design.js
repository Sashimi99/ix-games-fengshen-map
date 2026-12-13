(() => {
  if (globalThis.IxUI) return;
  const watchOptions = root => {
    const updateNotes = () => {
      const hasContent = [...root.querySelectorAll('tbody tr:not([hidden]) > td:nth-child(4)')]
        .some(cell => cell.textContent.trim() !== '');
      root.toggleAttribute('data-ix-notes', hasContent);
    };
    updateNotes();
    new MutationObserver(updateNotes).observe(root, {
      childList:true, characterData:true, subtree:true, attributes:true, attributeFilter:['hidden'],
    });
  };

  function watchPersuasion(guide) {
    const update = () => {
      for (const block of guide.querySelectorAll('.guide-highlight.persuade')) {
        const text = block.textContent.normalize('NFKC').trim();
        block.toggleAttribute('data-ix-no-persuasion', /^(?:說得\s*:\s*)?無[。.]?$/.test(text));
      }
    };
    update();
    new MutationObserver(update).observe(guide, {childList:true, characterData:true, subtree:true});
  }

  function register(root = document) {
    for (const table of root.querySelectorAll('.ix-tool-table:not([data-ix-ui-ready])')) {
      table.setAttribute('data-ix-ui-ready','');
      watchOptions(table);
    }
  }

  const showResult = (target, block = 'nearest') =>
    target.scrollIntoView({behavior:'smooth', block, inline:'nearest'});

  document.addEventListener('click', event => {
    const drawer = document.getElementById('game-drawer');
    const nav = event.target.closest('.room-button');
    if (drawer?.contains(nav)) {
      const destination = nav.dataset.ixRoomTarget && document.getElementById(nav.dataset.ixRoomTarget);
      for (const page of document.querySelectorAll('[data-ix-custom-room]')) page.hidden = page !== destination;
      if (destination) {
        destination.setAttribute('data-ix-custom-room','');
        destination.setAttribute('data-ix-room','');
        document.querySelector('body > header')?.setAttribute('hidden','');
        for (const room of document.querySelectorAll('[data-ix-room]')) room.hidden = room !== destination;
        destination.hidden = false;
        document.body.classList.remove('drawer-open');
        document.getElementById('mobile-menu-toggle')?.setAttribute('aria-expanded','false');
        window.scrollTo(0,0);
      }
      for (const other of drawer.querySelectorAll('.room-button[aria-current]')) other.removeAttribute('aria-current');
      nav.setAttribute('aria-current','page');
    }
    const button = event.target.closest('button[data-ix-batch]');
    const room = button?.closest('.ix-tool');
    if (!room) return;
    for (const input of room.querySelectorAll('input[type=checkbox][data-ix-batch-option]:enabled')) {
      if (input.closest('[hidden]') || input.checked === (button.dataset.ixBatch === 'all')) continue;
      input.checked = button.dataset.ixBatch === 'all';
      input.dispatchEvent(new Event('change',{bubbles:true}));
    }
  });

  globalThis.IxUI = Object.freeze({register,showResult});
  function init() {
    register();
    const guide = document.getElementById('guide-room');
    if (guide) watchPersuasion(guide);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();

