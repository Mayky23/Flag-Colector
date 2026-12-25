document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('search');
    const platformFilter = document.getElementById('platform-filter');
    const difficultyFilter = document.getElementById('difficulty-filter');
    const osFilter = document.getElementById('os-filter');
    const exactMatch = document.getElementById('exact-match');
    const sortSelect = document.getElementById('sort');
    const grid = document.querySelector('.machines-grid');
    const count = document.getElementById('machines-count');
    const noResults = document.getElementById('no-results');

    const DIFFICULTY_ORDER = { easy: 1, medium: 2, hard: 3, insane: 4 };

    // El texto de cada tarjeta se lee una sola vez.
    const machines = Array.from(grid.querySelectorAll('.machine-card'), (card) => ({
        card,
        name: card.querySelector('h3').textContent.trim(),
        text: normalize([
            ...card.querySelectorAll('h3, .machine-meta span, .difficulty, .machine-techniques li')
        ].map((element) => element.textContent).join(' ')),
        ...card.dataset
    }));

    const sorters = {
        name: (a, b) => a.name.localeCompare(b.name, 'es', { numeric: true }),
        difficulty: (a, b) => DIFFICULTY_ORDER[a.difficulty] - DIFFICULTY_ORDER[b.difficulty] || sorters.name(a, b),
        platform: (a, b) => a.platform.localeCompare(b.platform) || sorters.name(a, b)
    };

    // Sin mayúsculas, tildes ni espacios repetidos: "Fácil" se encuentra escribiendo "facil".
    function normalize(text) {
        return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
    }

    function matchesSearch(machine) {
        const term = normalize(searchInput.value);
        return exactMatch.checked
            ? machine.text.includes(term)
            : term.split(' ').every((word) => machine.text.includes(word));
    }

    function render() {
        const visible = machines
            .filter((machine) => !platformFilter.value || machine.platform === platformFilter.value)
            .filter((machine) => !difficultyFilter.value || machine.difficulty === difficultyFilter.value)
            .filter((machine) => !osFilter.value || machine.os === osFilter.value)
            .filter(matchesSearch)
            .sort(sorters[sortSelect.value]);

        grid.replaceChildren(...visible.map((machine) => machine.card));
        count.textContent = visible.length === 1 ? '1 máquina disponible' : `${visible.length} máquinas disponibles`;
        noResults.hidden = visible.length > 0;
    }

    searchInput.addEventListener('input', render);
    [platformFilter, difficultyFilter, osFilter, exactMatch, sortSelect]
        .forEach((control) => control.addEventListener('change', render));
    render();
});
