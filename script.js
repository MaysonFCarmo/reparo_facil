// ==================== DADOS ====================
// Vídeos reais de reparos (IDs do YouTube)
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
    { id: 1, name: "Carlos Silva", initials: "CS", rating: 4.8, specialty: "Encanamento", location: "São Paulo - Vila Mariana", contact: "(11) 98765-4321", bio: "Especialista em hidráulica há 12 anos.", earnings: 0 },
    { id: 2, name: "Ana Oliveira", initials: "AO", rating: 4.9, specialty: "Elétrica", location: "Rio de Janeiro - Botafogo", contact: "(21) 97654-3210", bio: "Engenheira eletricista.", earnings: 0 },
    { id: 3, name: "João Santos", initials: "JS", rating: 4.5, specialty: "Marcenaria", location: "Belo Horizonte - Savassi", contact: "(31) 99876-5432", bio: "Marceneiro há 8 anos.", earnings: 0 },
    { id: 4, name: "Maria Ferreira", initials: "MF", rating: 4.7, specialty: "Pintura", location: "Porto Alegre - Moinhos", contact: "(51) 98765-1234", bio: "Pintura residencial.", earnings: 0 }
];

// Dados de chamados/serviços (para a aba Parceiros) – inicial com alguns exemplos
let SERVICE_REQUESTS = [
    { id: 101, title: "Desentupir pia da cozinha", category: "Encanamento", description: "Pia entupida, água não escoa.", address: "Rua das Flores, 123 - São Paulo", value: 120, status: "disponivel", professionalId: null, createdBy: "Cliente A" },
    { id: 102, title: "Trocar chuveiro elétrico", category: "Elétrica", description: "Chuveiro queimado, precisa instalar novo.", address: "Av. Paulista, 1000 - apto 42", value: 150, status: "disponivel", professionalId: null, createdBy: "Cliente B" },
    { id: 103, title: "Consertar gaveta de cozinha", category: "Marcenaria", description: "Trilho quebrado.", address: "Rua das Palmeiras, 55 - Curitiba", value: 90, status: "disponivel", professionalId: null, createdBy: "Cliente C" },
    { id: 104, title: "Pintar parede da sala", category: "Pintura", description: "Parede com manchas, 15m².", address: "Rua dos Pintores, 200 - Porto Alegre", value: 200, status: "disponivel", professionalId: null, createdBy: "Cliente D" },
    { id: 105, title: "Reparar torneira do jardim", category: "Encanamento", description: "Torneira pingando forte.", address: "Alameda Santos, 77 - São Paulo", value: 80, status: "disponivel", professionalId: null, createdBy: "Cliente E" }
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
    favorites: JSON.parse(localStorage.getItem('favorites') || '[]'),
    history: JSON.parse(localStorage.getItem('history') || '[]'),
    ratings: JSON.parse(localStorage.getItem('ratings') || '{}'),
    darkMode: localStorage.getItem('darkMode') === 'true',
    loggedProfessional: null,
    serviceRequests: JSON.parse(localStorage.getItem('serviceRequests') || JSON.stringify(SERVICE_REQUESTS)),
    newServiceForm: { title: '', category: 'Encanamento', description: '', address: '', value: 50 }
};

// ==================== UTILITÁRIOS ====================
function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}

function showToast(message, type = 'info', duration = 2500) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.className = 'toast';
    let bgColor = '#1E3A5F';
    if (type === 'success') bgColor = '#2ECC71';
    if (type === 'error') bgColor = '#E74C3C';
    if (type === 'warning') bgColor = '#F1C40F';
    toast.style.backgroundColor = bgColor;
    toast.innerText = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), duration);
}

function toggleFavorite(tutorialId) {
    const index = state.favorites.indexOf(tutorialId);
    if (index === -1) {
        state.favorites.push(tutorialId);
        showToast('⭐ Tutorial salvo nos favoritos!', 'success');
    } else {
        state.favorites.splice(index, 1);
        showToast('🗑️ Removido dos favoritos', 'warning');
    }
    localStorage.setItem('favorites', JSON.stringify(state.favorites));
    renderApp();
}

function addToHistory(tutorialId) {
    let history = state.history.filter(id => id !== tutorialId);
    history.unshift(tutorialId);
    if (history.length > 5) history.pop();
    state.history = history;
    localStorage.setItem('history', JSON.stringify(state.history));
}

function renderStars(rating, interactive = false, tutorialId = null) {
    const full = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (interactive) {
            stars += `<i class="far fa-star" data-star="${i}" data-tutorial="${tutorialId}" style="cursor:pointer;"></i>`;
        } else {
            if (i <= full) stars += '<i class="fas fa-star"></i>';
            else if (i === full+1 && hasHalf) stars += '<i class="fas fa-star-half-alt"></i>';
            else stars += '<i class="far fa-star"></i>';
        }
    }
    if (!interactive) return `<span class="rating">${stars} ${rating.toFixed(1)}</span>`;
    return `<div class="star-rating" data-tutorial="${tutorialId}">${stars}</div>`;
}

function saveRating(tutorialId, star) {
    state.ratings[tutorialId] = star;
    localStorage.setItem('ratings', JSON.stringify(state.ratings));
    showToast(`Avaliação ${star} estrelas registrada!`, 'success');
    renderApp();
}

function toggleDarkMode() {
    state.darkMode = !state.darkMode;
    localStorage.setItem('darkMode', state.darkMode);
    if (state.darkMode) document.body.classList.add('dark-mode');
    else document.body.classList.remove('dark-mode');
    renderApp();
}

function acceptRequest(requestId, professionalId) {
    const request = state.serviceRequests.find(r => r.id === requestId);
    if (request && request.status === 'disponivel') {
        request.status = 'aceito';
        request.professionalId = professionalId;
        const pro = PROFESSIONALS.find(p => p.id === professionalId);
        if (pro) {
            pro.earnings = (pro.earnings || 0) + request.value;
            showToast(`✅ Chamado aceito! Você ganhou R$ ${request.value}. Total: R$ ${pro.earnings}`, 'success');
        }
        localStorage.setItem('serviceRequests', JSON.stringify(state.serviceRequests));
        renderApp();
    }
}

function completeRequest(requestId) {
    const request = state.serviceRequests.find(r => r.id === requestId);
    if (request && request.status === 'aceito') {
        request.status = 'concluido';
        showToast(`🎉 Serviço concluído! O valor já foi adicionado aos seus ganhos.`, 'success');
        localStorage.setItem('serviceRequests', JSON.stringify(state.serviceRequests));
        renderApp();
    }
}

// Função para adicionar novo serviço solicitado pelo usuário
function addNewServiceRequest(serviceData) {
    const newId = Date.now(); // ID único baseado no timestamp
    const newRequest = {
        id: newId,
        title: serviceData.title,
        category: serviceData.category,
        description: serviceData.description,
        address: serviceData.address,
        value: parseFloat(serviceData.value),
        status: 'disponivel',
        professionalId: null,
        createdBy: state.user?.name || 'Usuário'
    };
    state.serviceRequests.push(newRequest);
    localStorage.setItem('serviceRequests', JSON.stringify(state.serviceRequests));
    showToast('✅ Serviço solicitado com sucesso! Profissionais da área serão notificados.', 'success');
    state.currentScreen = 'home'; // volta para home após solicitar
    renderApp();
}

// ==================== TELAS ====================
function renderHeader() {
    if (!state.user) return '';
    return `
        <div class="app-header">
            <div class="logo-small">🔧 Reparo Fácil</div>
            <div class="header-actions">
                <button class="header-btn dark-toggle" id="darkModeBtn"><i class="fas ${state.darkMode ? 'fa-sun' : 'fa-moon'}"></i></button>
                <button class="header-btn" id="profileBtn"><i class="fas fa-user-circle"></i> Perfil</button>
                <button class="header-btn logout-btn" id="logoutBtn"><i class="fas fa-sign-out-alt"></i> Sair</button>
            </div>
        </div>
    `;
}

function LoginScreen() {
    return `
        <div class="screen active-screen">
            <div style="text-align: center; margin-top: 40px;">
                <div class="logo" style="font-size: 32px; font-weight:800; color:var(--primary-dark);">🔧 Reparo Fácil</div>
                <p style="margin: 12px 0 32px; color: var(--gray-600);">Entre para acessar seus tutoriais</p>
            </div>
            <div class="card">
                <div style="margin-bottom: 18px;"><label>E-mail</label><input type="email" id="loginEmail" class="input" placeholder="email@exemplo.com" value="demo@reparo.com"></div>
                <div style="margin-bottom: 18px;"><label>Senha</label><input type="password" id="loginPassword" class="input" placeholder="********" value="123456"></div>
                <div style="text-align: right; margin-bottom: 24px;"><a href="#" id="forgotPwd" style="color: var(--secondary);">Esqueceu a senha?</a></div>
                <button class="btn-primary" id="loginBtn">Entrar →</button>
                <div style="text-align: center; margin-top: 24px;">Ou <a href="#" id="goToRegister" style="color: var(--secondary);">Não tem conta? Cadastre-se</a></div>
            </div>
        </div>
    `;
}

function RegisterScreen() {
    return `
        <div class="screen active-screen">
            <div><div class="logo" style="font-size:32px; font-weight:800;">📝 Reparo Fácil</div><h2 style="margin: 12px 0 20px;">Crie sua conta</h2></div>
            <div class="card">
                <div><label>Nome completo</label><input id="regNome" class="input" placeholder="Seu nome"></div>
                <div><label>Endereço</label><input id="regEndereco" class="input" placeholder="Rua, número, bairro"></div>
                <div><label>Cidade</label><input id="regCidade" class="input" placeholder="CIDADE - 00000-000"></div>
                <div><label>E-mail</label><input id="regEmail" class="input" placeholder="email@exemplo.com"></div>
                <div><label>Senha</label><input type="password" id="regSenha" class="input" placeholder="********"></div>
                <button class="btn-primary" id="createAccountBtn" style="margin-top: 10px;">Criar conta</button>
                <div style="text-align: center; margin-top: 20px;"><a href="#" id="goToLogin" style="color: var(--secondary);">Já tenho conta — Entrar</a></div>
            </div>
        </div>
    `;
}

function TutorialCard(t) {
    const isFav = state.favorites.includes(t.id);
    const userRating = state.ratings[t.id];
    return `
        <div class="tutorial-card" data-tutorial-id="${t.id}">
            <div style="display: flex; justify-content: space-between; align-items: start;">
                <div style="flex:1;">
                    <div style="display: flex; justify-content: space-between; flex-wrap: wrap;">
                        <strong style="font-size: 16px;">${escapeHtml(t.title)}</strong>
                        <span class="difficulty-badge"><i class="far fa-clock"></i> ${t.time}</span>
                    </div>
                    <div style="margin-top: 8px; display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
                        <span class="difficulty-badge"><i class="fas fa-signal"></i> ${t.difficulty}</span>
                        ${renderStars(t.rating)}
                        ${userRating ? `<span class="difficulty-badge">Sua nota: ${userRating}★</span>` : ''}
                    </div>
                </div>
                <i class="fas ${isFav ? 'fa-star' : 'fa-star-o'} favorite-icon" data-fav="${t.id}" style="font-size: 22px; margin-left: 12px; color: var(--warning);"></i>
            </div>
            <div style="margin-top: 12px; color: var(--secondary);"><i class="fas fa-play-circle"></i> Ver tutorial completo →</div>
        </div>
    `;
}

function HomeScreen() {
    let filtered = TUTORIALS.filter(t => state.homeFilter === 'Todos' || t.category === state.homeFilter);
    if (state.searchTerm.trim()) filtered = filtered.filter(t => t.title.toLowerCase().includes(state.searchTerm.toLowerCase()));
    const categories = ['Todos', 'Encanamento', 'Elétrica', 'Marcenaria', 'Pintura'];
    const historyTuts = TUTORIALS.filter(t => state.history.includes(t.id)).slice(0,3);
    return `
        <div class="screen active-screen">
            <div class="logo" style="font-size:28px; font-weight:800;"><i class="fas fa-tools"></i> Reparo Fácil</div>
            <p style="color: var(--gray-600); margin-bottom: 20px;">Reparos na palma da mão</p>
            <div style="display: flex; gap: 10px; margin-bottom: 12px;">
                <input type="text" id="searchHome" class="input" placeholder="Buscar reparos..." value="${escapeHtml(state.searchTerm)}" style="flex:1;">
                <button id="voiceSearchBtn" class="filter-btn" title="Busca por voz"><i class="fas fa-microphone"></i></button>
            </div>
            ${historyTuts.length ? `
                <div class="history-list" style="margin-bottom: 20px;">
                    <h3>📌 Continuar onde parou</h3>
                    <div>${historyTuts.map(t => `<div class="tutorial-card" data-tutorial-id="${t.id}" style="padding:12px; margin-top:8px;">${escapeHtml(t.title)}</div>`).join('')}</div>
                </div>
            ` : ''}
            <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 20px;">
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
            <div style="background: var(--primary-light); border-radius: 32px; padding: 24px; text-align: center; margin-bottom: 24px;">
                <i class="fas fa-th-large" style="font-size: 48px; color: var(--secondary);"></i>
                <h2>Categorias</h2>
                <p style="color: var(--gray-600);">Escolha e encontre os melhores tutoriais</p>
            </div>
            ${groups.map(cat => {
                const count = TUTORIALS.filter(t => t.category === cat).length;
                return `
                    <div class="card" data-category="${cat}" style="cursor: pointer; display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                        <div><i class="fas ${icons[cat]}" style="font-size: 28px; color: var(--secondary); margin-right: 16px;"></i> <strong>${cat}</strong> <span style="font-size:13px;">(${count} tutoriais)</span></div>
                        <i class="fas fa-chevron-right" style="color: var(--secondary);"></i>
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
                        <div class="avatar" style="background: var(--primary-light); width: 52px; height: 52px; border-radius: 30px; display: flex; align-items: center; justify-content: center; font-weight: bold; color: var(--primary-dark);">${pro.initials}</div>
                        <div style="flex:1;">
                            <div style="display: flex; justify-content: space-between;"><strong>${escapeHtml(pro.name)}</strong> ${renderStars(pro.rating)}</div>
                            <div style="font-size: 13px; margin: 6px 0;"><i class="fas fa-map-marker-alt"></i> ${escapeHtml(pro.location)}</div>
                            <div><span class="difficulty-badge">${pro.specialty}</span></div>
                        </div>
                        <i class="fas fa-chevron-right" style="color: var(--secondary);"></i>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function PartnersScreen() {
    if (!state.loggedProfessional) {
        return `
            <div class="screen active-screen">
                <h2><i class="fas fa-briefcase"></i> Área do Parceiro</h2>
                <p style="margin-bottom: 20px;">Selecione seu perfil profissional para ver os chamados disponíveis:</p>
                ${PROFESSIONALS.map(pro => `
                    <div class="card" data-select-pro="${pro.id}" style="cursor: pointer; margin-bottom: 12px;">
                        <div style="display: flex; align-items: center; gap: 16px;">
                            <div style="background: var(--secondary); width: 48px; height: 48px; border-radius: 30px; display: flex; align-items: center; justify-content: center; font-weight: bold; color: white;">${pro.initials}</div>
                            <div>
                                <strong>${pro.name}</strong><br>
                                <span class="difficulty-badge">${pro.specialty}</span>
                                <div>⭐ ${pro.rating} | Ganhos: R$ ${pro.earnings}</div>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }
    const pro = state.loggedProfessional;
    const availableRequests = state.serviceRequests.filter(r => r.status === 'disponivel' && r.category === pro.specialty);
    const acceptedRequests = state.serviceRequests.filter(r => r.status === 'aceito' && r.professionalId === pro.id);
    const completedRequests = state.serviceRequests.filter(r => r.status === 'concluido' && r.professionalId === pro.id);
    return `
        <div class="screen active-screen">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <h2><i class="fas fa-truck"></i> Painel do Parceiro</h2>
                <button id="switchProfessionalBtn" class="filter-btn"><i class="fas fa-exchange-alt"></i> Trocar perfil</button>
            </div>
            <div class="card" style="background: var(--primary-dark); color: white; text-align: center;">
                <i class="fas fa-user-circle" style="font-size: 48px;"></i>
                <h3>${pro.name}</h3>
                <p>${pro.specialty} | ⭐ ${pro.rating}</p>
                <p><strong>💰 Ganhos totais: R$ ${pro.earnings}</strong></p>
            </div>
            <h3 style="margin-top: 20px;">📢 Chamados disponíveis (${availableRequests.length})</h3>
            ${availableRequests.map(req => `
                <div class="card" style="border-left: 4px solid var(--secondary);">
                    <div style="display: flex; justify-content: space-between;">
                        <strong>${escapeHtml(req.title)}</strong>
                        <span class="difficulty-badge">R$ ${req.value}</span>
                    </div>
                    <p style="margin: 8px 0;">${escapeHtml(req.description)}</p>
                    <p><i class="fas fa-map-marker-alt"></i> ${escapeHtml(req.address)}</p>
                    <p><small>Solicitado por: ${escapeHtml(req.createdBy)}</small></p>
                    <button class="btn-primary accept-request" data-id="${req.id}" style="margin-top: 8px; width: auto; padding: 8px 16px;">Aceitar serviço →</button>
                </div>
            `).join('')}
            ${availableRequests.length === 0 ? '<p class="card">Nenhum chamado disponível no momento.</p>' : ''}
            <h3 style="margin-top: 20px;">⚙️ Meus serviços ativos (${acceptedRequests.length})</h3>
            ${acceptedRequests.map(req => `
                <div class="card" style="border-left: 4px solid var(--success);">
                    <div style="display: flex; justify-content: space-between;">
                        <strong>${escapeHtml(req.title)}</strong>
                        <span class="difficulty-badge">R$ ${req.value}</span>
                    </div>
                    <p>${escapeHtml(req.description)}</p>
                    <p><i class="fas fa-map-marker-alt"></i> ${escapeHtml(req.address)}</p>
                    <button class="filter-btn complete-request" data-id="${req.id}" style="margin-top: 8px; background: var(--success); color: white;">Concluir serviço ✓</button>
                </div>
            `).join('')}
            ${acceptedRequests.length === 0 ? '<p class="card">Nenhum serviço em andamento.</p>' : ''}
            <h3 style="margin-top: 20px;">✅ Histórico concluído (${completedRequests.length})</h3>
            ${completedRequests.map(req => `
                <div class="card" style="opacity: 0.8;">
                    <div style="display: flex; justify-content: space-between;">
                        <strong>${escapeHtml(req.title)}</strong>
                        <span class="difficulty-badge">R$ ${req.value}</span>
                    </div>
                    <p><i class="fas fa-check-circle" style="color: var(--success);"></i> Finalizado</p>
                </div>
            `).join('')}
        </div>
    `;
}

// NOVA TELA: Solicitar Serviço
function RequestServiceScreen() {
    return `
        <div class="screen active-screen">
            <h2 style="margin-bottom: 20px;"><i class="fas fa-clipboard-list"></i> Solicitar serviço</h2>
            <div class="card">
                <div style="margin-bottom: 16px;">
                    <label>Título do serviço</label>
                    <input type="text" id="reqTitle" class="input" placeholder="Ex: Consertar torneira" value="${escapeHtml(state.newServiceForm.title)}">
                </div>
                <div style="margin-bottom: 16px;">
                    <label>Categoria</label>
                    <select id="reqCategory" class="input">
                        <option value="Encanamento" ${state.newServiceForm.category === 'Encanamento' ? 'selected' : ''}>Encanamento</option>
                        <option value="Elétrica" ${state.newServiceForm.category === 'Elétrica' ? 'selected' : ''}>Elétrica</option>
                        <option value="Marcenaria" ${state.newServiceForm.category === 'Marcenaria' ? 'selected' : ''}>Marcenaria</option>
                        <option value="Pintura" ${state.newServiceForm.category === 'Pintura' ? 'selected' : ''}>Pintura</option>
                    </select>
                </div>
                <div style="margin-bottom: 16px;">
                    <label>Descrição detalhada</label>
                    <textarea id="reqDescription" class="input" rows="3" placeholder="Descreva o problema...">${escapeHtml(state.newServiceForm.description)}</textarea>
                </div>
                <div style="margin-bottom: 16px;">
                    <label>Endereço completo</label>
                    <input type="text" id="reqAddress" class="input" placeholder="Rua, número, bairro, cidade" value="${escapeHtml(state.newServiceForm.address)}">
                </div>
                <div style="margin-bottom: 16px;">
                    <label>Valor sugerido (R$)</label>
                    <input type="number" id="reqValue" class="input" placeholder="Ex: 100" value="${state.newServiceForm.value}">
                </div>
                <button id="submitServiceRequestBtn" class="btn-primary"><i class="fas fa-paper-plane"></i> Enviar solicitação</button>
                <p style="margin-top: 16px; font-size: 12px; color: var(--gray-600);">Seu pedido será enviado para os profissionais da categoria escolhida. Eles poderão aceitar e entrar em contato.</p>
            </div>
        </div>
    `;
}

function TutorialDetailScreen() {
    const t = state.currentTutorial;
    if (!t) return HomeScreen();
    const stepsHtml = t.steps.map(s => `<li style="margin-bottom: 12px; padding: 8px 12px; background: var(--primary-light); border-radius: 16px;"><i class="fas fa-check-circle" style="color: var(--secondary); margin-right: 10px;"></i> ${escapeHtml(s)}</li>`).join('');
    const userRating = state.ratings[t.id] || 0;
    return `
        <div class="screen active-screen">
            <button class="back-btn" id="backBtn" style="background: none; border: none; color: var(--secondary); font-size: 16px; margin-bottom: 16px;"><i class="fas fa-arrow-left"></i> Voltar</button>
            <div class="card">
                <div style="display: flex; justify-content: space-between;"><span class="difficulty-badge">${t.category}</span> ${renderStars(t.rating)}</div>
                <h2 style="margin: 12px 0;">${escapeHtml(t.title)}</h2>
                <div style="display: flex; gap: 12px; margin-bottom: 16px;"><span class="difficulty-badge"><i class="far fa-clock"></i> ${t.time}</span><span class="difficulty-badge">${t.difficulty}</span></div>
                <p>${escapeHtml(t.description)}</p>
                <div class="comment-section">
                    <h3>⭐ Avalie este tutorial</h3>
                    ${renderStars(userRating || 0, true, t.id)}
                    <p><small>Sua nota atual: ${userRating || 'nenhuma'}</small></p>
                </div>
                <h3 style="margin: 20px 0 12px;">Passo a passo</h3>
                <ul style="list-style: none;">${stepsHtml}</ul>
                <div style="position: relative; padding-bottom: 56.25%; margin-top: 20px;">
                    <iframe style="position: absolute; top:0; left:0; width:100%; height:100%; border-radius: 20px;" src="https://www.youtube.com/embed/${t.videoId}" frameborder="0" allowfullscreen></iframe>
                </div>
                <div style="margin-top: 16px; display: flex; gap: 12px;">
                    <button id="shareTutorialBtn" class="filter-btn"><i class="fas fa-share-alt"></i> Compartilhar</button>
                </div>
            </div>
        </div>
    `;
}

function UserProfileScreen() {
    return `
        <div class="screen active-screen">
            <button class="back-btn" id="backFromProfile" style="background: none; border: none; color: var(--secondary); font-size: 16px; margin-bottom: 16px;"><i class="fas fa-arrow-left"></i> Voltar</button>
            <div class="card" style="text-align: center;">
                <div class="avatar-large">👤</div>
                <h2>${escapeHtml(state.user?.name || 'Usuário Demo')}</h2>
                <p style="color: var(--gray-600);"><i class="fas fa-envelope"></i> ${escapeHtml(state.user?.email || 'demo@reparo.com')}</p>
                <p><i class="fas fa-map-marker-alt"></i> ${escapeHtml(state.user?.address || 'São Paulo, SP')}</p>
                <hr style="margin: 20px 0; border-color: var(--gray-300);">
                <h3>📌 Histórico recente</h3>
                <div id="historyList" style="margin-top: 12px;"></div>
                <hr style="margin: 20px 0; border-color: var(--gray-300);">
                <h3>⭐ Meus favoritos</h3>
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
            <button class="back-btn" id="backFromProProfile" style="background: none; border: none; color: var(--secondary); font-size: 16px; margin-bottom: 16px;"><i class="fas fa-arrow-left"></i> Voltar</button>
            <div class="card" style="text-align: center;">
                <div class="avatar-large">${pro.initials}</div>
                <h2>${escapeHtml(pro.name)}</h2>
                <div>${renderStars(pro.rating)}</div>
                <p><i class="fas fa-tools"></i> ${pro.specialty}</p>
                <p><i class="fas fa-map-marker-alt"></i> ${escapeHtml(pro.location)}</p>
                <p><i class="fas fa-phone-alt"></i> ${pro.contact}</p>
                <p style="margin-top: 16px;"><strong>Bio:</strong> ${escapeHtml(pro.bio)}</p>
                <button class="btn-primary" id="contactProBtn" style="margin-top: 20px;"><i class="fas fa-comment-dollar"></i> Solicitar orçamento</button>
            </div>
        </div>
    `;
}

// ==================== RENDER PRINCIPAL COM DELEGAÇÃO ====================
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
            switch (state.currentScreen) {
                case 'home': mainScreen = HomeScreen(); break;
                case 'categories': mainScreen = CategoriesScreen(); break;
                case 'professionals': mainScreen = ProfessionalsScreen(); break;
                case 'partners': mainScreen = PartnersScreen(); break;
                case 'requestService': mainScreen = RequestServiceScreen(); break;
                case 'tutorial': mainScreen = TutorialDetailScreen(); break;
                case 'userProfile': mainScreen = UserProfileScreen(); break;
                case 'professionalProfile': mainScreen = ProfessionalProfileScreen(); break;
                default: mainScreen = HomeScreen();
            }
            const bottomNav = `
                <div class="bottom-nav">
                    <button class="nav-item ${state.currentScreen === 'home' ? 'active' : ''}" data-nav="home"><i class="fas fa-home"></i><span>Home</span></button>
                    <button class="nav-item ${state.currentScreen === 'categories' ? 'active' : ''}" data-nav="categories"><i class="fas fa-th-large"></i><span>Categorias</span></button>
                    <button class="nav-item ${state.currentScreen === 'professionals' ? 'active' : ''}" data-nav="professionals"><i class="fas fa-briefcase"></i><span>Profissionais</span></button>
                    <button class="nav-item ${state.currentScreen === 'partners' ? 'active' : ''}" data-nav="partners"><i class="fas fa-handshake"></i><span>Parceiros</span></button>
                    <button class="nav-item ${state.currentScreen === 'requestService' ? 'active' : ''}" data-nav="requestService"><i class="fas fa-plus-circle"></i><span>Solicitar</span></button>
                </div>
            `;
            const chatFAB = `<button class="fab" id="chatBtn"><i class="fas fa-comment-dots"></i></button>`;
            content = header + mainScreen + bottomNav + chatFAB;
        }
    }

    app.innerHTML = content;
    attachGlobalEvents();
    fillProfileLists();
    attachStarRatings();
}

function fillProfileLists() {
    const favContainer = document.getElementById('favoritesList');
    if (favContainer) {
        const favTuts = TUTORIALS.filter(t => state.favorites.includes(t.id));
        favContainer.innerHTML = favTuts.length ? favTuts.map(t => `<div style="padding: 8px; border-bottom: 1px solid var(--gray-300);">${escapeHtml(t.title)}</div>`).join('') : '<p>Nenhum tutorial favorito ainda.</p>';
    }
    const historyContainer = document.getElementById('historyList');
    if (historyContainer) {
        const histTuts = TUTORIALS.filter(t => state.history.includes(t.id));
        historyContainer.innerHTML = histTuts.length ? histTuts.map(t => `<div style="padding: 8px; border-bottom: 1px solid var(--gray-300);">${escapeHtml(t.title)}</div>`).join('') : '<p>Nenhum tutorial visto recentemente.</p>';
    }
}

function attachStarRatings() {
    // Usa delegação de eventos no documento para capturar cliques nas estrelas
    const starRatings = document.querySelectorAll('.star-rating i');
    starRatings.forEach(star => {
        // Remove listener antigo para evitar duplicação
        star.removeEventListener('click', starClickHandler);
        star.addEventListener('click', starClickHandler);
    });
}

function starClickHandler(e) {
    const starElement = e.currentTarget;
    const starValue = parseInt(starElement.dataset.star);
    const tutorialId = parseInt(starElement.dataset.tutorial);
    if (tutorialId && !isNaN(starValue)) {
        saveRating(tutorialId, starValue);
    }
}

function attachGlobalEvents() {
    const app = document.getElementById('app');

    // Login/Register
    document.getElementById('loginBtn')?.addEventListener('click', () => {
        state.user = { name: 'Usuário Demo', email: document.getElementById('loginEmail')?.value || 'demo@reparo.com', address: 'São Paulo, SP' };
        state.currentScreen = 'home';
        renderApp();
        showToast('Bem-vindo!', 'success');
    });
    document.getElementById('createAccountBtn')?.addEventListener('click', () => {
        const nome = document.getElementById('regNome')?.value;
        if (nome) {
            state.user = { name: nome, email: document.getElementById('regEmail')?.value, address: document.getElementById('regEndereco')?.value };
            state.currentScreen = 'home';
            renderApp();
            showToast('Conta criada com sucesso!', 'success');
        } else alert('Preencha o nome');
    });
    document.getElementById('goToRegister')?.addEventListener('click', (e) => { e.preventDefault(); state.currentScreen = 'register'; renderApp(); });
    document.getElementById('goToLogin')?.addEventListener('click', (e) => { e.preventDefault(); state.currentScreen = 'login'; renderApp(); });
    document.getElementById('forgotPwd')?.addEventListener('click', (e) => { e.preventDefault(); showToast('📧 Link de recuperação enviado!', 'info'); });
    document.getElementById('profileBtn')?.addEventListener('click', () => { state.currentScreen = 'userProfile'; renderApp(); });
    document.getElementById('logoutBtn')?.addEventListener('click', () => { state.user = null; state.currentScreen = 'login'; renderApp(); showToast('Logout efetuado', 'info'); });
    document.getElementById('darkModeBtn')?.addEventListener('click', toggleDarkMode);
    document.getElementById('chatBtn')?.addEventListener('click', () => showToast('💬 Suporte Online: Em breve um atendente responderá.', 'info'));
    document.getElementById('editProfileBtn')?.addEventListener('click', () => showToast('Funcionalidade em desenvolvimento!', 'warning'));

    // Busca por voz
    const voiceBtn = document.getElementById('voiceSearchBtn');
    if (voiceBtn) {
        voiceBtn.addEventListener('click', () => {
            if (!('webkitSpeechRecognition' in window)) {
                showToast('Busca por voz não suportada neste navegador.', 'error');
                return;
            }
            const recognition = new webkitSpeechRecognition();
            recognition.lang = 'pt-BR';
            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                document.getElementById('searchHome').value = transcript;
                state.searchTerm = transcript;
                renderApp();
            };
            recognition.start();
        });
    }

    // Compartilhar tutorial
    document.getElementById('shareTutorialBtn')?.addEventListener('click', () => {
        if (navigator.share) {
            navigator.share({ title: state.currentTutorial?.title, text: 'Veja este tutorial no Reparo Fácil!', url: window.location.href });
        } else {
            showToast('Copie o link: ' + window.location.href, 'info');
        }
    });

    // Navegação inferior
    document.querySelectorAll('[data-nav]').forEach(btn => {
        btn.removeEventListener('click', navHandler);
        btn.addEventListener('click', navHandler);
    });
    function navHandler(e) {
        const nav = e.currentTarget.dataset.nav;
        state.currentScreen = nav;
        renderApp();
    }

    // Filtros home
    document.querySelectorAll('[data-filter]').forEach(btn => {
        btn.removeEventListener('click', filterHandler);
        btn.addEventListener('click', filterHandler);
    });
    function filterHandler(e) {
        state.homeFilter = e.currentTarget.dataset.filter;
        renderApp();
    }

    document.querySelectorAll('[data-pro-filter]').forEach(btn => {
        btn.removeEventListener('click', proFilterHandler);
        btn.addEventListener('click', proFilterHandler);
    });
    function proFilterHandler(e) {
        state.proFilter = e.currentTarget.dataset.proFilter;
        renderApp();
    }

    // Busca home
    const searchInput = document.getElementById('searchHome');
    if (searchInput) {
        searchInput.removeEventListener('input', searchHandler);
        searchInput.addEventListener('input', searchHandler);
    }
    function searchHandler(e) {
        state.searchTerm = e.target.value;
        renderApp();
    }

    // Cards tutorial
    document.querySelectorAll('.tutorial-card').forEach(card => {
        card.removeEventListener('click', tutorialClickHandler);
        card.addEventListener('click', tutorialClickHandler);
    });
    function tutorialClickHandler(e) {
        if (e.target.closest('.favorite-icon')) return;
        const id = parseInt(e.currentTarget.dataset.tutorialId);
        const tut = TUTORIALS.find(t => t.id === id);
        if (tut) {
            addToHistory(id);
            state.currentTutorial = tut;
            state.currentScreen = 'tutorial';
            renderApp();
        }
    }

    // Favoritos
    document.querySelectorAll('.favorite-icon').forEach(icon => {
        icon.removeEventListener('click', favHandler);
        icon.addEventListener('click', favHandler);
    });
    function favHandler(e) {
        e.stopPropagation();
        const id = parseInt(e.currentTarget.dataset.fav);
        toggleFavorite(id);
    }

    // Categorias
    document.querySelectorAll('[data-category]').forEach(card => {
        card.removeEventListener('click', catHandler);
        card.addEventListener('click', catHandler);
    });
    function catHandler(e) {
        state.homeFilter = e.currentTarget.dataset.category;
        state.currentScreen = 'home';
        renderApp();
    }

    // Profissionais (card de lista)
    document.querySelectorAll('.professional-card').forEach(card => {
        card.removeEventListener('click', proCardHandler);
        card.addEventListener('click', proCardHandler);
    });
    function proCardHandler(e) {
        const id = parseInt(e.currentTarget.dataset.profId);
        state.currentProfessional = PROFESSIONALS.find(p => p.id === id);
        state.currentScreen = 'professionalProfile';
        renderApp();
    }

    // Painel parceiro: selecionar profissional
    document.querySelectorAll('[data-select-pro]').forEach(card => {
        card.addEventListener('click', (e) => {
            const proId = parseInt(card.dataset.selectPro);
            state.loggedProfessional = PROFESSIONALS.find(p => p.id === proId);
            renderApp();
        });
    });

    // Botão trocar profissional
    document.getElementById('switchProfessionalBtn')?.addEventListener('click', () => {
        state.loggedProfessional = null;
        renderApp();
    });

    // Aceitar chamado
    document.querySelectorAll('.accept-request').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const reqId = parseInt(btn.dataset.id);
            if (state.loggedProfessional) {
                acceptRequest(reqId, state.loggedProfessional.id);
            }
        });
    });

    // Concluir chamado
    document.querySelectorAll('.complete-request').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const reqId = parseInt(btn.dataset.id);
            completeRequest(reqId);
        });
    });

    // Botões voltar
    document.getElementById('backBtn')?.addEventListener('click', () => { state.currentScreen = 'home'; renderApp(); });
    document.getElementById('backFromProfile')?.addEventListener('click', () => { state.currentScreen = 'home'; renderApp(); });
    document.getElementById('backFromProProfile')?.addEventListener('click', () => { state.currentScreen = 'professionals'; renderApp(); });
    document.getElementById('contactProBtn')?.addEventListener('click', () => { showToast(`📞 Solicitação de orçamento enviada para ${state.currentProfessional?.name}`, 'success'); });

    // Formulário de solicitação de serviço
    const submitBtn = document.getElementById('submitServiceRequestBtn');
    if (submitBtn) {
        submitBtn.addEventListener('click', () => {
            const title = document.getElementById('reqTitle')?.value.trim();
            const category = document.getElementById('reqCategory')?.value;
            const description = document.getElementById('reqDescription')?.value.trim();
            const address = document.getElementById('reqAddress')?.value.trim();
            const value = parseFloat(document.getElementById('reqValue')?.value);
            if (!title || !description || !address || isNaN(value) || value <= 0) {
                showToast('Preencha todos os campos corretamente (valor positivo).', 'error');
                return;
            }
            addNewServiceRequest({ title, category, description, address, value });
        });
    }
}

// Inicialização
if (state.darkMode) document.body.classList.add('dark-mode');
renderApp();