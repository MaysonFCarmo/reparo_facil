// DADOS
const TUTORIALS = [
    { id: 1, title: "Consertar torneira pingando", category: "Encanamento", difficulty: "fácil", time: "30 min", rating: 4.0, description: "Aprenda a resolver torneira que pinga. Economize água.", steps: ["Feche o registro", "Remova a tampa", "Troque a borracha", "Remonte"], videoId: "dQw4w9WgXcQ" },
    { id: 2, title: "Desentupir ralo do banheiro", category: "Encanamento", difficulty: "fácil", time: "20 min", rating: 4.2, description: "Técnicas caseiras eficientes.", steps: ["Remova a tampa", "Use desentupidor", "Bicarbonato", "Enxágue"], videoId: "dQw4w9WgXcQ" },
    { id: 3, title: "Trocar tomada residencial", category: "Elétrica", difficulty: "médio", time: "45 min", rating: 4.5, description: "Segurança total ao trocar tomadas.", steps: ["Desligue o disjuntor", "Remova a tampa", "Troque os fios", "Teste"], videoId: "dQw4w9WgXcQ" },
    { id: 4, title: "Instalar ventilador de teto", category: "Elétrica", difficulty: "difícil", time: "1h30", rating: 4.7, description: "Passo a passo completo.", steps: ["Fixe a base", "Conecte fios", "Prenda pás", "Teste"], videoId: "dQw4w9WgXcQ" },
    { id: 5, title: "Reparos em móveis de madeira", category: "Marcenaria", difficulty: "médio", time: "50 min", rating: 4.3, description: "Arranhões e pernas soltas.", steps: ["Lixe", "Massa para madeira", "Lixe novamente", "Verniz"], videoId: "dQw4w9WgXcQ" },
    { id: 6, title: "Pintura de parede simples", category: "Pintura", difficulty: "fácil", time: "1h", rating: 4.1, description: "Acabamento profissional.", steps: ["Proteja móveis", "Lixe a parede", "Fundo preparador", "Aplique tinta"], videoId: "dQw4w9WgXcQ" },
    { id: 7, title: "Substituir válvula de descarga", category: "Encanamento", difficulty: "médio", time: "40 min", rating: 4.3, description: "Evite vazamentos.", steps: ["Feche o registro", "Desrosqueie", "Instale nova", "Teste"], videoId: "dQw4w9WgXcQ" },
    { id: 8, title: "Reparar sifão da pia", category: "Encanamento", difficulty: "fácil", time: "25 min", rating: 4.0, description: "Desentupir ou trocar.", steps: ["Balde embaixo", "Desrosqueie", "Limpe", "Remonte"], videoId: "dQw4w9WgXcQ" },
    { id: 9, title: "Trocar lâmpada fluorescente", category: "Elétrica", difficulty: "fácil", time: "15 min", rating: 4.0, description: "Substituição simples.", steps: ["Desligue a energia", "Remova a antiga", "Instale nova", "Teste"], videoId: "dQw4w9WgXcQ" },
    { id: 10, title: "Interruptor three-way", category: "Elétrica", difficulty: "difícil", time: "1h", rating: 4.6, description: "Controle de dois pontos.", steps: ["Desligue o disjuntor", "Identifique fios", "Conecte esquema", "Teste"], videoId: "dQw4w9WgXcQ" },
    { id: 11, title: "Ajustar portas de armário", category: "Marcenaria", difficulty: "fácil", time: "30 min", rating: 4.2, description: "Regule dobradiças.", steps: ["Identifique desalinhamento", "Aperte dobradiças", "Teste movimento", "Calços"], videoId: "dQw4w9WgXcQ" },
    { id: 12, title: "Consertar gaveta emperrada", category: "Marcenaria", difficulty: "fácil", time: "25 min", rating: 4.0, description: "Gaveta deslizando bem.", steps: ["Remova a gaveta", "Lubrifique trilhos", "Ajuste parafusos", "Recoloque"], videoId: "dQw4w9WgXcQ" },
    { id: 13, title: "Remover manchas de umidade", category: "Pintura", difficulty: "médio", time: "1h20", rating: 4.3, description: "Trate mofo antes de pintar.", steps: ["Lixe a mancha", "Selador anti-mofo", "Emboço", "Pinte"], videoId: "dQw4w9WgXcQ" },
    { id: 14, title: "Pintura de portas e janelas", category: "Pintura", difficulty: "médio", time: "1h30", rating: 4.4, description: "Renove com qualidade.", steps: ["Lixe a superfície", "Massa corrida", "Lixe novamente", "Pinte"], videoId: "dQw4w9WgXcQ" }
];

const PROFESSIONALS = [
    { id: 1, name: "Carlos Silva", initials: "CS", rating: 4.8, specialty: "Encanamento", location: "São Paulo - Vila Mariana", contact: "(11) 98765-4321", bio: "Especialista em hidráulica há 12 anos, atende toda região sul de SP." },
    { id: 2, name: "Ana Oliveira", initials: "AO", rating: 4.9, specialty: "Elétrica", location: "Rio de Janeiro - Botafogo", contact: "(21) 97654-3210", bio: "Engenheira eletricista, resolve problemas residenciais e comerciais." },
    { id: 3, name: "João Santos", initials: "JS", rating: 4.5, specialty: "Marcenaria", location: "Belo Horizonte - Savassi", contact: "(31) 99876-5432", bio: "Marceneiro com 8 anos de experiência, móveis planejados e reparos." },
    { id: 4, name: "Maria Ferreira", initials: "MF", rating: 4.7, specialty: "Pintura", location: "Porto Alegre - Moinhos", contact: "(51) 98765-1234", bio: "Profissional em pintura residencial e empresarial, acabamento impecável." },
    { id: 5, name: "Pedro Souza", initials: "PS", rating: 4.3, specialty: "Encanamento", location: "Curitiba - Batel", contact: "(41) 99988-7766", bio: "Encanador com vasta experiência em desentupimentos e instalações." },
    { id: 6, name: "Lucia Mendes", initials: "LM", rating: 4.6, specialty: "Elétrica", location: "Brasília - Asa Sul", contact: "(61) 99877-6655", bio: "Especialista em instalação elétrica e automação residencial." },
    { id: 7, name: "Roberto Alves", initials: "RA", rating: 4.9, specialty: "Marcenaria", location: "Salvador - Rio Vermelho", contact: "(71) 98744-3322", bio: "Marcenaria fina e restauração de móveis antigos." },
    { id: 8, name: "Fernanda Costa", initials: "FC", rating: 4.4, specialty: "Pintura", location: "Recife - Boa Viagem", contact: "(81) 97633-2211", bio: "Pintura de interiores e exteriores, com técnicas modernas." }
];

// Estado global
let state = {
    user: null,
    currentScreen: 'login',
    homeFilter: 'Todos',
    searchTerm: '',
    proFilter: 'Todos',
    currentTutorial: null,
    currentProfessional: null,
    favorites: JSON.parse(localStorage.getItem('favorites') || '[]')
};

function showToast(message, duration = 2500) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerText = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), duration);
}

function toggleFavorite(tutorialId) {
    const index = state.favorites.indexOf(tutorialId);
    if (index === -1) {
        state.favorites.push(tutorialId);
        showToast('⭐ Tutorial salvo nos favoritos!');
    } else {
        state.favorites.splice(index, 1);
        showToast('🗑️ Removido dos favoritos');
    }
    localStorage.setItem('favorites', JSON.stringify(state.favorites));
    renderApp();
}

function renderStars(rating) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    let stars = '';
    for (let i = 0; i < full; i++) stars += '<i class="fas fa-star"></i>';
    if (half) stars += '<i class="fas fa-star-half-alt"></i>';
    for (let i = stars.length / 15; i < 5; i++) stars += '<i class="far fa-star"></i>';
    return `<span class="rating">${stars} ${rating.toFixed(1)}</span>`;
}

// Header (somente logado)
function renderHeader() {
    if (!state.user) return '';
    return `
        <div class="app-header">
            <div class="logo-small">🔧 Reparo Fácil</div>
            <div class="header-actions">
                <button class="header-btn" id="profileBtn"><i class="fas fa-user-circle"></i> Perfil</button>
                <button class="header-btn logout-btn" id="logoutBtn"><i class="fas fa-sign-out-alt"></i> Sair</button>
            </div>
        </div>
    `;
}

// Telas
function LoginScreen() {
    return `
        <div class="screen active-screen">
            <div style="text-align: center; margin-top: 40px;">
                <div class="logo">🔧 Reparo Fácil</div>
                <p style="margin: 12px 0 32px; color: #9a6b3f;">Entre para acessar seus tutoriais</p>
            </div>
            <div class="card">
                <div style="margin-bottom: 18px;"><label>E-mail</label><input type="email" id="loginEmail" class="input" placeholder="email@exemplo.com" value="demo@reparo.com"></div>
                <div style="margin-bottom: 18px;"><label>Senha</label><input type="password" id="loginPassword" class="input" placeholder="********" value="123456"></div>
                <div style="text-align: right; margin-bottom: 24px;"><a href="#" id="forgotPwd" style="color: #f97316;">Esqueceu a senha?</a></div>
                <button class="btn-primary" id="loginBtn">Entrar →</button>
                <div style="text-align: center; margin-top: 24px;">Ou <a href="#" id="goToRegister" style="color: #f97316;">Não tem conta? Cadastre-se</a></div>
            </div>
        </div>
    `;
}

function RegisterScreen() {
    return `
        <div class="screen active-screen">
            <div><div class="logo">📝 Reparo Fácil</div><h2 style="margin: 12px 0 20px;">Crie sua conta</h2></div>
            <div class="card">
                <div><label>Nome completo</label><input id="regNome" class="input" placeholder="Seu nome"></div>
                <div><label>Endereço</label><input id="regEndereco" class="input" placeholder="Rua, número, bairro"></div>
                <div><label>Cidade</label><input id="regCidade" class="input" placeholder="CIDADE - 00000-000"></div>
                <div><label>E-mail</label><input id="regEmail" class="input" placeholder="email@exemplo.com"></div>
                <div><label>Senha</label><input type="password" id="regSenha" class="input" placeholder="********"></div>
                <button class="btn-primary" id="createAccountBtn" style="margin-top: 10px;">Criar conta</button>
                <div style="text-align: center; margin-top: 20px;"><a href="#" id="goToLogin" style="color: #f97316;">Já tenho conta — Entrar</a></div>
            </div>
        </div>
    `;
}

function TutorialCard(t) {
    const isFav = state.favorites.includes(t.id);
    return `
        <div class="tutorial-card" data-tutorial-id="${t.id}">
            <div style="display: flex; justify-content: space-between; align-items: start;">
                <div style="flex:1;">
                    <div style="display: flex; justify-content: space-between; flex-wrap: wrap;">
                        <strong style="font-size: 16px;">${t.title}</strong>
                        <span class="difficulty-badge"><i class="far fa-clock"></i> ${t.time}</span>
                    </div>
                    <div style="margin-top: 8px; display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
                        <span class="difficulty-badge"><i class="fas fa-signal"></i> ${t.difficulty}</span>
                        ${renderStars(t.rating)}
                    </div>
                </div>
                <i class="fas ${isFav ? 'fa-star' : 'fa-star-o'} favorite-icon" data-fav="${t.id}" style="font-size: 22px; margin-left: 12px;"></i>
            </div>
            <div style="margin-top: 12px; color: #f97316;"><i class="fas fa-play-circle"></i> Ver tutorial completo →</div>
        </div>
    `;
}

function HomeScreen() {
    let filtered = TUTORIALS.filter(t => state.homeFilter === 'Todos' || t.category === state.homeFilter);
    if (state.searchTerm.trim()) filtered = filtered.filter(t => t.title.toLowerCase().includes(state.searchTerm.toLowerCase()));
    const categories = ['Encanamento', 'Elétrica', 'Marcenaria', 'Pintura'];
    return `
        <div class="screen active-screen">
            <div class="logo"><i class="fas fa-tools"></i> Reparo Fácil</div>
            <p style="color: #b86f32; margin-bottom: 20px;">Reparos na palma da mão</p>
            <input type="text" id="searchHome" class="input" placeholder="Buscar reparos..." value="${state.searchTerm.replace(/"/g, '&quot;')}" style="margin-bottom: 20px;">
            <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 20px;">
                <button class="filter-btn ${state.homeFilter === 'Todos' ? 'active' : ''}" data-filter="Todos">Todos</button>
                ${categories.map(c => `<button class="filter-btn ${state.homeFilter === c ? 'active' : ''}" data-filter="${c}">${c}</button>`).join('')}
            </div>
            <div>${filtered.length ? filtered.map(t => TutorialCard(t)).join('') : '<div class="card" style="text-align:center;">Nenhum tutorial encontrado 🔍</div>'}</div>
        </div>
    `;
}

function CategoriesScreen() {
    const groups = ['Encanamento', 'Elétrica', 'Marcenaria', 'Pintura'];
    const icons = { Encanamento: 'fa-wrench', Elétrica: 'fa-bolt', Marcenaria: 'fa-hammer', Pintura: 'fa-paintbrush' };
    return `
        <div class="screen active-screen">
            <div style="background: #fff0e0; border-radius: 32px; padding: 24px; text-align: center; margin-bottom: 24px;">
                <i class="fas fa-th-large" style="font-size: 48px; color: #f97316;"></i>
                <h2>Categorias</h2>
                <p style="color: #b86f32;">Escolha e encontre os melhores tutoriais</p>
            </div>
            ${groups.map(cat => {
                const count = TUTORIALS.filter(t => t.category === cat).length;
                return `
                    <div class="card" data-category="${cat}" style="cursor: pointer; display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                        <div><i class="fas ${icons[cat]}" style="font-size: 28px; color: #f97316; margin-right: 16px;"></i> <strong>${cat}</strong> <span style="font-size:13px;">(${count} tutoriais)</span></div>
                        <i class="fas fa-chevron-right" style="color: #f97316;"></i>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

function ProfessionalsScreen() {
    let filtered = PROFESSIONALS.filter(p => state.proFilter === 'Todos' || p.specialty === state.proFilter);
    const filters = ['Todos', 'Encanamento', 'Elétrica', 'Marcenaria', 'Pintura'];
    return `
        <div class="screen active-screen">
            <h2 style="margin-bottom: 16px;"><i class="fas fa-users"></i> Profissionais</h2>
            <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 20px;">
                ${filters.map(f => `<button class="filter-btn ${state.proFilter === f ? 'active' : ''}" data-pro-filter="${f}">${f}</button>`).join('')}
            </div>
            ${filtered.map(pro => `
                <div class="professional-card" data-prof-id="${pro.id}">
                    <div style="display: flex; align-items: center; gap: 16px;">
                        <div class="avatar" style="background: #fff0e0; width: 52px; height: 52px; border-radius: 30px; display: flex; align-items: center; justify-content: center; font-weight: bold;">${pro.initials}</div>
                        <div style="flex:1;">
                            <div style="display: flex; justify-content: space-between;"><strong>${pro.name}</strong> ${renderStars(pro.rating)}</div>
                            <div style="font-size: 13px; margin: 6px 0;"><i class="fas fa-map-marker-alt"></i> ${pro.location}</div>
                            <div><span class="difficulty-badge">${pro.specialty}</span></div>
                        </div>
                        <i class="fas fa-chevron-right" style="color: #f97316;"></i>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function TutorialDetailScreen() {
    const t = state.currentTutorial;
    if (!t) return HomeScreen();
    const stepsHtml = t.steps.map(s => `<li style="margin-bottom: 12px; padding: 8px 12px; background: #fff0e0; border-radius: 16px;"><i class="fas fa-check-circle" style="color: #f97316; margin-right: 10px;"></i> ${s}</li>`).join('');
    return `
        <div class="screen active-screen">
            <button class="back-btn" id="backBtn" style="background: none; border: none; color: #f97316; font-size: 16px; margin-bottom: 16px;"><i class="fas fa-arrow-left"></i> Voltar</button>
            <div class="card">
                <div style="display: flex; justify-content: space-between;"><span class="difficulty-badge">${t.category}</span> ${renderStars(t.rating)}</div>
                <h2 style="margin: 12px 0;">${t.title}</h2>
                <div style="display: flex; gap: 12px; margin-bottom: 16px;"><span class="difficulty-badge"><i class="far fa-clock"></i> ${t.time}</span><span class="difficulty-badge">${t.difficulty}</span></div>
                <p>${t.description}</p>
                <h3 style="margin: 20px 0 12px;">Passo a passo</h3>
                <ul style="list-style: none;">${stepsHtml}</ul>
                <div style="position: relative; padding-bottom: 56.25%; margin-top: 20px;"><iframe style="position: absolute; top:0; left:0; width:100%; height:100%; border-radius: 20px;" src="https://www.youtube.com/embed/${t.videoId}" frameborder="0" allowfullscreen></iframe></div>
            </div>
        </div>
    `;
}

function UserProfileScreen() {
    return `
        <div class="screen active-screen">
            <button class="back-btn" id="backFromProfile" style="background: none; border: none; color: #f97316; font-size: 16px; margin-bottom: 16px;"><i class="fas fa-arrow-left"></i> Voltar</button>
            <div class="card" style="text-align: center;">
                <div class="avatar-large">👤</div>
                <h2>${state.user?.name || 'Usuário Demo'}</h2>
                <p style="color: #b86f32;"><i class="fas fa-envelope"></i> ${state.user?.email || 'demo@reparo.com'}</p>
                <p><i class="fas fa-map-marker-alt"></i> ${state.user?.address || 'São Paulo, SP'}</p>
                <hr style="margin: 20px 0; border-color: #ffe0b5;">
                <h3>Meus favoritos</h3>
                <div id="favoritesList" style="margin-top: 12px;"></div>
            </div>
            <button class="btn-primary" id="editProfileBtn" style="margin-top: 10px;">Editar Perfil</button>
        </div>
    `;
}

function ProfessionalProfileScreen() {
    const pro = state.currentProfessional;
    if (!pro) return ProfessionalsScreen();
    return `
        <div class="screen active-screen">
            <button class="back-btn" id="backFromProProfile" style="background: none; border: none; color: #f97316; font-size: 16px; margin-bottom: 16px;"><i class="fas fa-arrow-left"></i> Voltar</button>
            <div class="card" style="text-align: center;">
                <div class="avatar-large">${pro.initials}</div>
                <h2>${pro.name}</h2>
                <div>${renderStars(pro.rating)}</div>
                <p><i class="fas fa-tools"></i> ${pro.specialty}</p>
                <p><i class="fas fa-map-marker-alt"></i> ${pro.location}</p>
                <p><i class="fas fa-phone-alt"></i> ${pro.contact}</p>
                <p style="margin-top: 16px;"><strong>Bio:</strong> ${pro.bio}</p>
                <button class="btn-primary" id="contactProBtn" style="margin-top: 20px;"><i class="fas fa-comment-dollar"></i> Solicitar orçamento</button>
            </div>
        </div>
    `;
}

function renderApp() {
    const app = document.getElementById('app');
    let content = '';

    if (state.currentScreen === 'login') {
        content = LoginScreen();
    } else if (state.currentScreen === 'register') {
        content = RegisterScreen();
    } else {
        if (!state.user) {
            state.currentScreen = 'login';
            content = LoginScreen();
        } else {
            const header = renderHeader();
            let mainScreen = '';
            if (state.currentScreen === 'home') mainScreen = HomeScreen();
            else if (state.currentScreen === 'categories') mainScreen = CategoriesScreen();
            else if (state.currentScreen === 'professionals') mainScreen = ProfessionalsScreen();
            else if (state.currentScreen === 'tutorial') mainScreen = TutorialDetailScreen();
            else if (state.currentScreen === 'userProfile') mainScreen = UserProfileScreen();
            else if (state.currentScreen === 'professionalProfile') mainScreen = ProfessionalProfileScreen();
            else mainScreen = HomeScreen();

            const bottomNav = `
                <div class="bottom-nav">
                    <button class="nav-item ${state.currentScreen === 'home' ? 'active' : ''}" data-nav="home"><i class="fas fa-home"></i><span>Home</span></button>
                    <button class="nav-item ${state.currentScreen === 'categories' ? 'active' : ''}" data-nav="categories"><i class="fas fa-th-large"></i><span>Categorias</span></button>
                    <button class="nav-item ${state.currentScreen === 'professionals' ? 'active' : ''}" data-nav="professionals"><i class="fas fa-briefcase"></i><span>Profissionais</span></button>
                </div>
            `;
            const chatFAB = `<button class="fab" id="chatBtn"><i class="fas fa-comment-dots"></i></button>`;
            content = header + mainScreen + bottomNav + chatFAB;
        }
    }

    app.innerHTML = content;
    attachEvents();
}

function attachEvents() {
    // Login/Register
    document.getElementById('loginBtn')?.addEventListener('click', () => {
        state.user = { name: 'Usuário Demo', email: document.getElementById('loginEmail')?.value || 'demo@reparo.com', address: 'São Paulo, SP' };
        state.currentScreen = 'home';
        renderApp();
        showToast('Bem-vindo!');
    });
    document.getElementById('createAccountBtn')?.addEventListener('click', () => {
        const nome = document.getElementById('regNome')?.value;
        if (nome) {
            state.user = { name: nome, email: document.getElementById('regEmail')?.value, address: document.getElementById('regEndereco')?.value };
            state.currentScreen = 'home';
            renderApp();
            showToast('Conta criada com sucesso!');
        } else alert('Preencha o nome');
    });
    document.getElementById('goToRegister')?.addEventListener('click', (e) => { e.preventDefault(); state.currentScreen = 'register'; renderApp(); });
    document.getElementById('goToLogin')?.addEventListener('click', (e) => { e.preventDefault(); state.currentScreen = 'login'; renderApp(); });
    document.getElementById('forgotPwd')?.addEventListener('click', (e) => { e.preventDefault(); showToast('📧 Link de recuperação enviado!'); });

    // Header buttons
    document.getElementById('profileBtn')?.addEventListener('click', () => { state.currentScreen = 'userProfile'; renderApp(); });
    document.getElementById('logoutBtn')?.addEventListener('click', () => { state.user = null; state.currentScreen = 'login'; renderApp(); showToast('Logout efetuado'); });

    // Bottom nav
    document.querySelectorAll('[data-nav]').forEach(btn => {
        btn.addEventListener('click', () => { state.currentScreen = btn.dataset.nav; renderApp(); });
    });

    // Filtros home
    document.querySelectorAll('[data-filter]').forEach(btn => {
        btn.addEventListener('click', () => { state.homeFilter = btn.dataset.filter; renderApp(); });
    });
    document.getElementById('searchHome')?.addEventListener('input', (e) => { state.searchTerm = e.target.value; renderApp(); });

    // Filtros profissionais
    document.querySelectorAll('[data-pro-filter]').forEach(btn => {
        btn.addEventListener('click', () => { state.proFilter = btn.dataset.proFilter; renderApp(); });
    });

    // Tutoriais
    document.querySelectorAll('.tutorial-card').forEach(card => {
        const id = parseInt(card.dataset.tutorialId);
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.favorite-icon')) {
                state.currentTutorial = TUTORIALS.find(t => t.id === id);
                state.currentScreen = 'tutorial';
                renderApp();
            }
        });
    });
    document.querySelectorAll('.favorite-icon').forEach(icon => {
        icon.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(icon.dataset.fav);
            toggleFavorite(id);
        });
    });
    document.getElementById('backBtn')?.addEventListener('click', () => { state.currentScreen = 'home'; renderApp(); });

    // Categorias
    document.querySelectorAll('[data-category]').forEach(card => {
        card.addEventListener('click', () => {
            state.homeFilter = card.dataset.category;
            state.currentScreen = 'home';
            renderApp();
        });
    });

    // Profissionais (abrir perfil)
    document.querySelectorAll('.professional-card').forEach(card => {
        const id = parseInt(card.dataset.profId);
        card.addEventListener('click', () => {
            state.currentProfessional = PROFESSIONALS.find(p => p.id === id);
            state.currentScreen = 'professionalProfile';
            renderApp();
        });
    });
    document.getElementById('backFromProfile')?.addEventListener('click', () => { state.currentScreen = 'home'; renderApp(); });
    document.getElementById('backFromProProfile')?.addEventListener('click', () => { state.currentScreen = 'professionals'; renderApp(); });
    document.getElementById('contactProBtn')?.addEventListener('click', () => {
        showToast(`📞 Solicitação de orçamento enviada para ${state.currentProfessional?.name}`);
    });

    // Chat flutuante
    document.getElementById('chatBtn')?.addEventListener('click', () => showToast('💬 Suporte Online: Em breve um atendente responderá.'));

    // Favoritos na tela de perfil
    const favContainer = document.getElementById('favoritesList');
    if (favContainer) {
        const favTuts = TUTORIALS.filter(t => state.favorites.includes(t.id));
        if (favTuts.length) {
            favContainer.innerHTML = favTuts.map(t => `<div style="padding: 8px; border-bottom: 1px solid #ffe0b5;">${t.title}</div>`).join('');
        } else {
            favContainer.innerHTML = '<p>Nenhum tutorial favorito ainda.</p>';
        }
    }
    document.getElementById('editProfileBtn')?.addEventListener('click', () => { showToast('Funcionalidade em desenvolvimento!'); });
}

// Inicialização
renderApp();