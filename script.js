(() => {
  const AVATAR_COLORS = [
    '#6366f1','#f59e0b','#10b981','#ef4444','#3b82f6',
    '#8b5cf6','#ec4899','#14b8a6','#f97316','#84cc16',
  ];

  let personas = [];

  const cardsArea    = document.getElementById('cardsArea');
  const addBtn       = document.getElementById('addPersonaBtn');
  const pName        = document.getElementById('pName');
  const pRole        = document.getElementById('pRole');
  const pAge         = document.getElementById('pAge');
  const pArchetype   = document.getElementById('pArchetype');
  const pGoals       = document.getElementById('pGoals');
  const pPains       = document.getElementById('pPains');
  const pBio         = document.getElementById('pBio');

  function initials(name) {
    return name.trim().split(/\s+/).slice(0, 2).map(w => w[0].toUpperCase()).join('') || '?';
  }

  function colorForName(name) {
    let hash = 0;
    for (const ch of name) hash = (hash * 31 + ch.charCodeAt(0)) & 0xffffffff;
    return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
  }

  function chipList(csv, cssClass) {
    return (csv || '').split(',').map(s => s.trim()).filter(Boolean)
      .map(s => `<span class="tag ${cssClass}">${s}</span>`).join('');
  }

  function render() {
    if (!personas.length) {
      cardsArea.innerHTML = '<div class="empty-state">No personas yet. Create one using the form.</div>';
      return;
    }

    cardsArea.innerHTML = personas.map((p, i) => {
      const bg = colorForName(p.name);
      return `
        <div class="persona-card">
          <button class="del-btn" data-del="${i}" title="Remove">×</button>
          <div class="card-header">
            <div class="avatar" style="background:${bg}">${initials(p.name)}</div>
            <div>
              <div class="card-name">${p.name}</div>
              <div class="card-role">${p.role}</div>
              <div class="card-age">${p.age ? 'Age ' + p.age : ''}</div>
            </div>
          </div>
          <div class="tag-row">
            <span class="tag archetype">${p.archetype}</span>
          </div>
          ${p.goals ? `<div class="section-lbl">Goals</div><div class="tag-row">${chipList(p.goals, 'goals-tag')}</div>` : ''}
          ${p.pains ? `<div class="section-lbl">Pain Points</div><div class="tag-row">${chipList(p.pains, 'pain-tag')}</div>` : ''}
          ${p.bio ? `<div class="card-bio">${p.bio}</div>` : ''}
        </div>`;
    }).join('');

    cardsArea.querySelectorAll('.del-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        personas.splice(Number(btn.dataset.del), 1);
        render();
      });
    });
  }

  addBtn.addEventListener('click', () => {
    const name = pName.value.trim();
    if (!name) { pName.focus(); return; }

    personas.push({
      name,
      role:      pRole.value.trim(),
      age:       pAge.value,
      archetype: pArchetype.value,
      goals:     pGoals.value.trim(),
      pains:     pPains.value.trim(),
      bio:       pBio.value.trim(),
    });

    // Reset form
    [pName, pRole, pAge, pGoals, pPains, pBio].forEach(el => { el.value = ''; });

    render();
  });

  render();
})();
