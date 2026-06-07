# 🔧 Reparo Fácil - Web App de Serviços de Manutenção e Reparos

**Reparo Fácil** é um aplicativo web completo para conectar usuários a tutoriais de reparos domésticos, profissionais especializados e um sistema de solicitação de serviços (estilo Uber para reparos). O app permite que os clientes solicitem serviços e que profissionais (parceiros) aceitem os chamados, acompanhem ganhos e histórico.

> ✅ Versão Web com design moderno, responsivo, modo escuro e armazenamento local (localStorage).  
> 🚀 Pronto para ser empacotado como APK (Android) via WebView ou Capacitor.

---

## 📸 Demonstração

![Tela Home](https://via.placeholder.com/800x400?text=Reparo+Fácil+-+Home)  
*Layout responsivo, cards em grid, navegação inferior intuitiva*

---

## ✨ Funcionalidades Principais

### Para todos os usuários
- ✅ **Tutoriais de reparos** (vídeos + passo a passo)
- ✅ **Favoritar tutoriais**
- ✅ **Histórico de visualização** (últimos 5 tutoriais)
- ✅ **Avaliação por estrelas** (salva no localStorage)
- ✅ **Busca por texto** e **busca por voz** (Web Speech API)
- ✅ **Compartilhamento** de tutoriais (Web Share API)
- ✅ **Modo escuro** (persistente)
- ✅ **Toasts coloridos** (feedback visual)

### Para clientes (usuários comuns)
- 📝 **Solicitar um serviço** – preencha título, categoria, descrição, endereço e valor sugerido. O pedido vai para a área dos parceiros.

### Para parceiros (profissionais)
- 👨‍🔧 **Painel exclusivo** – escolha seu perfil (Encanador, Eletricista, Marceneiro, Pintor)
- 📢 **Chamados disponíveis** – filtrados automaticamente pela sua especialidade
- ✅ **Aceitar serviços** – ao aceitar, o valor é adicionado aos seus ganhos
- ⚙️ **Serviços ativos** – acompanhe os pedidos em andamento
- ✅ **Concluir serviços** – mova para o histórico e contabilize o pagamento
- 💰 **Ganhos totais** – somatório de todos os serviços concluídos

### Outros
- 👥 **Lista de profissionais** com avaliações e contato
- 🔍 **Filtros por categoria** em Tutoriais e Profissionais
- 💬 **Suporte via chat** (mock – botão flutuante)

---

## 🧱 Tecnologias Utilizadas

| Tecnologia       | Finalidade                          |
|-----------------|-------------------------------------|
| HTML5           | Estrutura das telas                 |
| CSS3 (Flex/Grid)| Layout responsivo, modo escuro, animações |
| JavaScript ES6+ | Lógica do app, interatividade       |
| Font Awesome 6  | Ícones                              |
| Google Fonts    | Fonte Inter                         |
| localStorage    | Persistência (favoritos, histórico, avaliações, chamados) |
| Web Speech API  | Busca por voz                       |
| Web Share API   | Compartilhamento de tutoriais       |

---

## 📁 Estrutura do Projeto
reparo-facil/
├── index.html # Página principal
├── style.css # Estilos (variáveis CSS, grid, responsividade)
├── script.js # Toda a lógica (telas, eventos, dados)
└── README.md # Este arquivo
---

## 🚀 Como Executar o Projeto Localmente

1. **Clone o repositório**
   ```bash
   git clone https://github.com/seu-usuario/reparo-facil.git
   cd reparo-facil

Abra o arquivo index.html no seu navegador (recomenda-se usar um servidor local para evitar problemas com CORS em alguns recursos):

Com Live Server (VS Code) ou

Com Python: python -m http.server 8000 e acesse http://localhost:8000

Login – use as credenciais demo:

E-mail: demo@reparo.com

Senha: 123456 (qualquer valor – não há validação real)

Explore as abas: Home, Categorias, Profissionais, Parceiros, Solicitar Serviço.

# 🧪 Dados Mockados
O app vem com dados de exemplo para:

14 tutoriais (cobrindo 4 categorias)

8 profissionais (com especialidades e contatos)

5 chamados iniciais (para demonstração)

Todos os dados são armazenados no localStorage e podem ser modificados diretamente no código (arrays TUTORIALS, PROFESSIONALS, SERVICE_REQUESTS).

# 📄 Licença
Este projeto está sob a licença MIT. Sinta-se livre para usar, modificar e distribuir.

Link do projeto: https://github.com/seu-usuario/reparo-facil

# 🧾 Notas de versão
v1.0.0 – Lançamento inicial

Tutoriais, favoritos, histórico, avaliações

Painel de profissionais e parceiros (aceitação de serviços)

Solicitação de serviços pelo cliente

Modo escuro, busca por voz, compartilhamento

Layout responsivo com grid (2/3 colunas)

Próximos passos (sugestões)

Backend real (Firebase) para persistência online

Notificações push para novos chamados

Integração com Google Maps para endereço

Avaliação dos profissionais pelos clientes
