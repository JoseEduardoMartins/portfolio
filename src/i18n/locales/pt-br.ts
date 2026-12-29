const ptBr = {
    translations: {
        translateOptions: {
            label: "Idioma",
            portuguese: "Português",
            english: "Inglês",
            spanish: "Espanhol",
        },
        nav: {
            home: "Início",
            journey: "Trajetória",
            work: "Trabalhos",
            contact: "Contato",
        },
        seo: {
            home: {
                title: "Eduardo Martins — Software Engineer",
                description:
                    "Software Engineer & Frontend Specialist. JavaScript, TypeScript, React, Node.js, microfrontends e design systems.",
            },
            journey: {
                title: "Trajetória — Eduardo Martins",
                description:
                    "Minha experiência, formação e as tecnologias que domino como engenheiro de software.",
            },
            work: {
                title: "Trabalhos — Eduardo Martins",
                description:
                    "Produtos que construí de ponta a ponta, bibliotecas e ferramentas open source e projetos para clientes.",
            },
            contact: {
                title: "Contato — Eduardo Martins",
                description:
                    "Vamos conversar sobre o seu projeto. Estou aberto a novas oportunidades.",
            },
        },
        pages: {
            journey: {
                eyebrow: "Trajetória",
                title: "Experiência & formação",
                intro: "Onde trabalhei, as tecnologias que domino e como cheguei até aqui.",
            },
            work: {
                eyebrow: "Trabalhos",
                title: "Produtos & projetos",
                intro: "Produtos que construí de ponta a ponta, bibliotecas e ferramentas open source e projetos sob medida para clientes.",
                jumpTo: "Ir para a seção",
                githubChip: "No GitHub",
                sections: {
                    product: {
                        eyebrow: "Produtos",
                        title: "Produtos que construí de ponta a ponta",
                        intro: "SaaS e sistemas completos — do banco de dados à interface — pensados, desenhados e entregues por mim.",
                    },
                    openSource: {
                        eyebrow: "Open source",
                        title: "Bibliotecas & ferramentas",
                        intro: "Código aberto para outras pessoas usarem: uma biblioteca publicada no npm e uma extensão para o desktop Linux.",
                    },
                    client: {
                        eyebrow: "Clientes",
                        title: "Projetos para clientes",
                        intro: "Trabalhos sob medida, feitos para a marca e as necessidades de quem me contratou.",
                    },
                },
            },
        },
        works: {
            type: "Produto próprio",
            typeClient: "Projeto de cliente",
            typeOpenSource: "Open source",
            viewCase: "Ver case study",
            labels: {
                back: "Trabalhos",
                aboutTitle: "Sobre o projeto",
                roleLabel: "Meu papel",
                stackLabel: "Stack",
                modulesTitle: "Módulos do sistema",
                builtTitle: "O que eu construí",
                visitSite: "Ver ao vivo",
                viewNpm: "Ver no npm",
                featuresTitle: "Principais recursos",
                repoSource: "Código no GitHub",
                repoBackend: "Código da API",
                repoFrontend: "Código do frontend",
            },
            infinider: {
                tagline:
                    "Plataforma completa de gestão para restaurantes — do cardápio digital ao painel operacional em tempo real.",
                aboutTitle: "Sobre o projeto",
                summary:
                    "O Infinider é um produto full-stack que criei para digitalizar a operação de restaurantes: um portal de pedidos para o cliente, um painel de gestão para operadores e donos, e um backend multi-tenant com atualizações em tempo real.",
                role: "Full-stack — arquitetura, frontend, backend e design system",
                roleLabel: "Meu papel",
                stackLabel: "Stack",
                back: "Trabalhos",
                components: {
                    title: "Arquitetura do sistema",
                    liveLabel: "Ver ao vivo",
                    npmLabel: "Ver no npm",
                    backend: {
                        name: "Backend",
                        desc: "API em NestJS com WebSocket para eventos em tempo real, RBAC e multi-tenancy — cada restaurante com dados isolados. Persistência com TypeORM e MySQL.",
                    },
                    manager: {
                        name: "Painel de gestão",
                        desc: "Frontend em React para operadores e donos: pedidos ao vivo, mapa de mesas, catálogo de produtos, relatórios e auditoria.",
                    },
                    landing: {
                        name: "Landing page",
                        desc: "Site institucional de captação, apresentando o produto e convertendo restaurantes interessados.",
                    },
                    webOrder: {
                        name: "Cardápio online",
                        desc: "Portal de pedidos para o cliente final: cardápio digital, comanda e checkout direto da mesa ou do balcão.",
                    },
                    designSystem: {
                        name: "Design System",
                        desc: "Biblioteca de componentes publicada no npm como @fast-food/design-system: React + TypeScript + Vite, estruturada em Atomic Design, com Tailwind, tokens de cor/espaçamento/tipografia e documentação no Storybook — consumida por todos os frontends.",
                    },
                },
            },
            chavetta: {
                tagline:
                    "SaaS de gestão imobiliária que leva um imóvel do anúncio ao repasse do aluguel num sistema só — vitrine, CRM, contratos e caixa.",
                summary:
                    "O Chavetta é um produto full-stack para corretores e imobiliárias: o mesmo cadastro de imóvel alimenta a vitrine pública, o funil de leads, a agenda de visitas, o contrato de locação e o caixa. Nada de copiar dados de uma ferramenta para outra — do primeiro anúncio ao repasse do aluguel, tudo num lugar só.",
                role: "Full-stack — produto, arquitetura, frontend e API",
                components: {
                    listings: {
                        name: "Imóveis & vitrine",
                        desc: "Cadastro de imóveis com fotos, busca com 13 filtros e uma vitrine própria com a marca da imobiliária, que publica nos portais ZAP, VivaReal e OLX e capta leads direto no CRM.",
                        tags: ["Vitrine própria", "13 filtros", "Upload de fotos"],
                    },
                    crm: {
                        name: "CRM & funil",
                        desc: "Funil de vendas em kanban com 7 etapas: cada visitante da vitrine vira lead automaticamente e avança arrastando o card.",
                        tags: ["Kanban", "7 etapas", "Leads automáticos"],
                    },
                    agenda: {
                        name: "Clientes & agenda",
                        desc: "Match entre as preferências do cliente e os imóveis disponíveis, proprietários com dados bancários e PIX, e agenda de visitas com confirmação automática no WhatsApp.",
                        tags: ["Match de imóveis", "Agenda", "WhatsApp"],
                    },
                    finance: {
                        name: "Financeiro & caixa",
                        desc: "Fluxo de caixa com receitas e despesas; aluguel, repasse, comissão e multa entram no caixa sozinhos, com painel de estoque, funil e saldo do mês.",
                        tags: ["Fluxo de caixa", "Comissões", "Painel"],
                    },
                    rent: {
                        name: "Aluguéis & cobrança",
                        desc: "Contratos de locação com parcelas automáticas, boleto e PIX com baixa automática, inadimplência com multa e juros proporcionais e repasse ao proprietário em lote.",
                        tags: ["Boleto & PIX", "Baixa automática", "Repasse"],
                    },
                    marketing: {
                        name: "Marketing com IA",
                        desc: "Feed no padrão VRSync para os portais e textos para Instagram, Facebook e TikTok gerados com IA no tom de cada rede.",
                        tags: ["VRSync", "ZAP · VivaReal · OLX", "IA generativa"],
                    },
                },
            },
            teamManager: {
                tagline:
                    "Kit de gestão de equipes para pequenas e médias empresas: o que foi decidido na reunião vira resultado, sem planilhas espalhadas.",
                summary:
                    "O Kit de Gestão de Equipes reúne o ciclo completo de gestão num só sistema — do diagnóstico da área aos indicadores. São 5 módulos e 15 ferramentas para organizar responsabilidades, conduzir reuniões com pauta, cobrar compromissos, desenvolver as pessoas e acompanhar metas, com 5 perfis de acesso e relatórios em PDF.",
                role: "Full-stack — produto, arquitetura, frontend e backend",
                components: {
                    organization: {
                        name: "Organização & processos",
                        desc: "Diagnóstico da área, matriz de atividades, mapa de responsabilidades com níveis de decisão (executa, recomenda, decide, aprova) e procedimentos operacionais.",
                        tags: ["Matriz de atividades", "Responsabilidades", "POPs"],
                    },
                    routine: {
                        name: "Rotina & reuniões",
                        desc: "Reuniões com pauta, decisões e próximos passos; acordos e compromissos ligados à reunião de origem, cada um com responsável e prazo.",
                        tags: ["Pauta", "Decisões", "Compromissos"],
                    },
                    people: {
                        name: "Pessoas & desenvolvimento",
                        desc: "Acompanhamentos, feedbacks, PDIs e mediação de conflitos — registros confidenciais com regras de acesso próprias: um gestor não vê o que o outro registrou.",
                        tags: ["Feedback", "PDI", "Sigilo por perfil"],
                    },
                    performance: {
                        name: "Desempenho & melhoria",
                        desc: "Registro de ocorrências, planos de ação com responsável e prazo, e um painel de indicadores com meta, unidade e gráfico de evolução.",
                        tags: ["Planos de ação", "Indicadores", "Metas"],
                    },
                    tracking: {
                        name: "Acompanhamento contínuo",
                        desc: "Calendário de acompanhamento e agenda integrada que juntam, por data, eventos, reuniões, compromissos, ações e atividades do período.",
                        tags: ["Agenda integrada", "Calendário", "Relatórios PDF"],
                    },
                },
            },
            kesia: {
                tagline:
                    "Site-portfólio para uma designer gráfica — apresenta identidade visual, logos e conteúdo para redes, do conceito à peça final.",
                summary:
                    "Desenvolvi o portfólio da Kesia Silva, designer gráfica de Florianópolis: um site de página única que organiza seis projetos de identidade visual, a trajetória e os serviços dela numa navegação fluida. Interface sob medida para a marca, com tipografia editorial e layout responsivo do desktop ao celular.",
                role: "Frontend — interface, desenvolvimento e deploy",
                components: {
                    hero: {
                        name: "Abertura & navegação",
                        desc: "Hero com tipografia editorial, índice navegável das seções e rolagem suave entre elas, com CTA direto para o contato.",
                        tags: ["Tipografia editorial", "Índice", "Scroll suave"],
                    },
                    projects: {
                        name: "Galeria de projetos",
                        desc: "Seis projetos de identidade visual e conteúdo para redes, cada um com descrição e grade de peças — logo, embalagem, cartão e social.",
                        tags: ["6 projetos", "Grade de peças"],
                    },
                    journey: {
                        name: "Trajetória & serviços",
                        desc: "Experiência, formação e os oito serviços da designer, organizados em seções escaneáveis.",
                        tags: ["Experiência", "8 serviços"],
                    },
                    contact: {
                        name: "Contato & responsivo",
                        desc: "Seção de contato com e-mail e LinkedIn e layout totalmente responsivo, do desktop ao celular.",
                        tags: ["Responsivo", "Contato"],
                    },
                },
            },
            miniLink: {
                tagline:
                    "SaaS de encurtamento de URLs: links curtos com endereço personalizado, QR Code e analytics de cada clique — sem guardar o IP de quem clicou.",
                summary:
                    "O mini-link é um encurtador de URLs que construí de ponta a ponta: uma API em NestJS que gera os links, responde o redirecionamento na raiz do domínio e registra cada clique, e um painel em React para criar, gerenciar e analisar os links. Vai além do link curto, com QR Code personalizável, estatísticas por dia, país, dispositivo e origem, planos com cota mensal, API pública com chaves de acesso e um painel administrativo com moderação de denúncias — tudo pensado para a LGPD.",
                role: "Full-stack — produto, arquitetura, API, frontend e deploy",
                repos: {
                    backend: "Código da API",
                    frontend: "Código do painel",
                },
                components: {
                    shortener: {
                        name: "Encurtamento & QR Code",
                        desc: "Código gerado ou endereço personalizado com checagem de disponibilidade enquanto se digita, data de expiração e destino editável. Cada link ganha um QR Code com prévia, cores e tamanho ajustáveis e download em PNG ou SVG.",
                        tags: ["Endereço personalizado", "Expiração", "QR Code PNG/SVG"],
                    },
                    redirect: {
                        name: "Redirecionamento rastreado",
                        desc: "O link curto responde na raiz do domínio com 302 sem cache, para que cada acesso seja contado e a troca de destino valha na hora. Pré-visualizações (HEAD) não contam como clique, robôs são identificados e links inexistentes, expirados ou bloqueados caem em páginas próprias.",
                        tags: ["302 sem cache", "Detecção de robôs", "Rate limit"],
                    },
                    analytics: {
                        name: "Analytics com privacidade",
                        desc: "Gráfico de cliques por dia no fuso de quem consulta, números do período e rankings de país, dispositivo, navegador, sistema e origem. Visitantes únicos são contados com hash do IP e sal diário — o IP nunca é gravado, e da origem fica só o domínio.",
                        tags: ["Cliques por dia", "GeoIP", "LGPD"],
                    },
                    saas: {
                        name: "Planos & API pública",
                        desc: "Planos Grátis, Pro e Business com cota mensal de links, recursos liberados por plano e histórico de analytics de 30 a 365 dias. Chaves de API com segredo exibido uma única vez e uma API v1 de links e estatísticas com limite de requisições por chave.",
                        tags: ["3 planos", "Chaves de API", "API v1"],
                    },
                    admin: {
                        name: "Administração & moderação",
                        desc: "Painel com indicadores da plataforma, gestão de usuários e planos, bloqueio de links e fila de denúncias — qualquer pessoa pode denunciar um link abusivo pela página pública.",
                        tags: ["Indicadores", "Denúncias", "Bloqueio de links"],
                    },
                },
            },
            reactStepFlow: {
                tagline:
                    "Biblioteca React headless e tipada para tours guiados e onboarding — publicada no npm, com core sem React e acessibilidade nativa.",
                summary:
                    "O react-step-flow é uma biblioteca open source que publiquei no npm para criar tours guiados, walkthroughs e onboarding em apps React — na linha do React Joyride e do Shepherd.js, mas com arquitetura headless: toda a lógica vive num core puro, sem React, e a interface é 100% substituível. A API pública é totalmente tipada, a suíte de testes roda em Vitest, os cenários ficam documentados no Storybook e cada versão sai automaticamente com semantic-release.",
                role: "Autor e mantenedor — API, arquitetura, testes e publicação",
                components: {
                    headless: {
                        name: "Core headless & tipado",
                        desc: "A engine — store, navegação, registro de elementos e eventos tipados — não depende de React nem toca no DOM. O React assina o estado via useSyncExternalStore com seletores estreitos, então iniciar um tour não re-renderiza o app inteiro.",
                        tags: ["Headless", "useSyncExternalStore", "TypeScript"],
                    },
                    slots: {
                        name: "Slots & temas",
                        desc: "Tooltip, overlay e spotlight são slots: dá para trocar qualquer um por um componente próprio sem tocar na lógica. O tooltip padrão lê CSS custom properties, então um tema escuro não exige código, e o posicionamento usa Floating UI.",
                        tags: ["Slots", "CSS variables", "Floating UI"],
                    },
                    flows: {
                        name: "Fluxos dinâmicos & multi-página",
                        desc: "Passos podem ser adicionados, removidos ou editados com o tour rodando. Um mesmo fluxo atravessa várias rotas usando metadata tipado, sem acoplar a biblioteca a um router, e eventos e callbacks avisam cada mudança de passo.",
                        tags: ["Fluxos dinâmicos", "Multi-rota", "Eventos"],
                    },
                    persistence: {
                        name: "Persistência",
                        desc: "Um tour concluído não volta a aparecer; basta subir a versão do fluxo para exibi-lo de novo depois de uma mudança. O armazenamento é um adapter plugável — localStorage por padrão ou o próprio servidor.",
                        tags: ["localStorage", "Versão por fluxo", "Adapter"],
                    },
                    a11y: {
                        name: "Acessibilidade",
                        desc: "Foco preso no tooltip, Esc para fechar e foco devolvido ao fim do tour. O tooltip é um dialog com ids únicos por instância — seguro com micro-frontends — e uma região aria-live anuncia “Passo X de N”, com texto localizável.",
                        tags: ["Focus trap", "ARIA", "Leitores de tela"],
                    },
                },
            },
            clipHistory: {
                tagline:
                    "Extensão do GNOME Shell que leva o histórico de área de transferência do Win+V para o Ubuntu no Wayland: Super+V, escolhe e cola.",
                summary:
                    "No Ubuntu com Wayland não existe um equivalente ao Win+V do Windows. O ubuntu-clip-history resolve isso como uma extensão do GNOME Shell: o Super+V abre, junto ao cursor de texto, um popup com tudo o que foi copiado — textos e imagens — e o item escolhido é colado de volta automaticamente. O histórico vem do daemon do GPaste via D-Bus, sem roubar o foco do teclado, e a colagem acontece dentro do próprio Shell, sem ferramentas externas.",
                role: "Autor — arquitetura, desenvolvimento, testes e CI",
                components: {
                    integration: {
                        name: "Histórico sem roubar o foco",
                        desc: "No Wayland, ler o clipboard de fora do compositor exige puxar o foco do teclado — o app em uso pisca e menus abertos se fecham. A extensão só escuta o sinal D-Bus do GPaste e lê os itens dele, sem nunca tocar no foco.",
                        tags: ["Wayland", "D-Bus", "GPaste"],
                    },
                    paste: {
                        name: "Colagem automática",
                        desc: "Ao escolher um item, ele é recopiado e o Ctrl+V é injetado por um teclado virtual do Clutter na janela que estava em foco. Em terminais, a extensão reconhece a janela e usa Ctrl+Shift+V.",
                        tags: ["Clutter", "Teclado virtual", "Terminais"],
                    },
                    picker: {
                        name: "Popup no cursor",
                        desc: "O popup abre no cursor de texto, com busca ao digitar, navegação pelo teclado, miniaturas de imagens, itens fixados que nunca expiram e exclusão individual ou total com confirmação. Acompanha o tema claro ou escuro do sistema.",
                        tags: ["Busca", "Itens fixados", "Tema claro/escuro"],
                    },
                    privacy: {
                        name: "Senhas protegidas",
                        desc: "Itens que o GPaste marca como senha aparecem mascarados: o valor nunca é exibido nem entra na busca — só é recopiado quando escolhido.",
                        tags: ["Mascaramento", "Privacidade"],
                    },
                    quality: {
                        name: "Testes, traduções & CI",
                        desc: "A lógica pura fica em módulos testados com gjs, inclusive a camada D-Bus, que é injetável. A interface é traduzida com gettext e o CI falha se alguma string ficar sem tradução. O atalho é editável nas preferências.",
                        tags: ["Testes com gjs", "gettext", "GitHub Actions"],
                    },
                },
            },
            dailyHealthyGoals: {
                tagline:
                    "App de saúde que monta as metas do dia — alimentação e exercícios — a partir de como você está se sentindo.",
                summary:
                    "O Daily Healthy Goals parte de um check-in simples — como você está se sentindo hoje? — e gera as metas do dia: refeições organizadas por momento e adequadas à idade, e exercícios com séries, repetições e descanso. O que cada pessoa acessa depende do plano de assinatura, pago com Stripe, e quem só quer conhecer pode usar como visitante, sem cadastro. Construí a API em NestJS e o app em React, com painel administrativo e interface em três idiomas.",
                role: "Full-stack — produto, API, frontend e pagamentos",
                components: {
                    checkin: {
                        name: "Check-in diário",
                        desc: "A pessoa escolhe como está no dia — com dor, inchada, normal… — e a API gera o plano correspondente. É um check-in por dia; refazer apaga as metas anteriores em cascata.",
                        tags: ["Estado do dia", "Plano gerado", "1 por dia"],
                    },
                    goals: {
                        name: "Metas de alimentação & exercício",
                        desc: "Refeições por momento do dia, filtradas pela faixa etária, com receitas e ingredientes, e exercícios com prescrição de séries, repetições e descanso. Cada meta é marcada como concluída ao longo do dia.",
                        tags: ["Refeições", "Prescrição", "Progresso"],
                    },
                    plans: {
                        name: "Planos & pagamento",
                        desc: "Tipos de usuário e planos bronze, prata e ouro definem quais alimentos e exercícios ficam disponíveis. O pagamento passa pelo Stripe Checkout e um webhook libera o plano assim que é confirmado.",
                        tags: ["Stripe Checkout", "Webhook", "Bronze · Prata · Ouro"],
                    },
                    guest: {
                        name: "Modo visitante & biblioteca",
                        desc: "Visitantes geram um plano temporário, sem nada salvo no banco, com as metas guardadas no próprio navegador. A biblioteca reúne alimentos e exercícios com filtros.",
                        tags: ["Sem cadastro", "Biblioteca", "Filtros"],
                    },
                    admin: {
                        name: "Administração & idiomas",
                        desc: "Painel com métricas e CRUD de usuários (com soft delete), alimentos, exercícios e planos. A interface está em português, inglês e espanhol, com componentes organizados em Atomic Design.",
                        tags: ["Métricas", "CRUD", "pt · en · es"],
                    },
                },
            },
            packFlow: {
                tagline:
                    "ERP/CRM para distribuidoras de embalagens: pedidos na rua, rota de visitas, estoque, fiado e compras num sistema só.",
                summary:
                    "O PackFlow organiza a operação de distribuidoras e revendas de embalagens plásticas. O vendedor lança os pedidos pelo celular, seguindo a rota de visitas do dia; a entrega baixa o estoque; o fiado fica registrado por cliente; e as compras de reposição partem de sugestões calculadas pelo próprio estoque. A API em NestJS tem dois perfis de acesso — administrador e operador — e o frontend em React é mobile-first.",
                role: "Full-stack — produto, API e frontend",
                components: {
                    sales: {
                        name: "Pedidos & rota do dia",
                        desc: "Clientes com dia fixo de visita formam a rota do dia. Os pedidos são lançados pelo celular, passam por status até a entrega, e a entrega baixa o estoque.",
                        tags: ["Mobile-first", "Rota de visitas", "Status do pedido"],
                    },
                    stock: {
                        name: "Estoque & kardex",
                        desc: "Produtos com unidade de medida, custo, preço de venda e estoque mínimo e máximo. Toda entrada e saída vira uma movimentação no kardex, com ajuste por contagem física, sempre em transação.",
                        tags: ["Kardex", "Mínimo/máximo", "Transacional"],
                    },
                    credit: {
                        name: "Fiado",
                        desc: "Vendas fiadas por cliente, com limite de crédito e quitação rápida; o total em aberto aparece no painel.",
                        tags: ["Limite de fiado", "Quitação"],
                    },
                    purchasing: {
                        name: "Compras & fornecedores",
                        desc: "Fornecedores ligados aos produtos que vendem. A ordem de compra nasce da sugestão — o que está abaixo do mínimo, completado até o máximo — e passa por conferência no recebimento e validação financeira.",
                        tags: ["Sugestão de compra", "Conferência", "Contas a pagar"],
                    },
                    access: {
                        name: "Painel & perfis de acesso",
                        desc: "A home resume o dia: rota, estoque baixo, fiado e contas a pagar. O administrador tem acesso total e o operador fica restrito à operação, com RBAC em guards globais e sessão com refresh token.",
                        tags: ["RBAC", "JWT + refresh", "Resumo do dia"],
                    },
                },
            },
        },
        header: {
            about: "Sobre",
            experiences: "Experiência",
            skills: "Habilidades",
            repositories: "Projetos",
            contact: "Contato",
        },
        home: {
            introduction: {
                hi: "Olá, eu sou",
                available: "Disponível para novas oportunidades",
                developer: "Software Engineer · Frontend Specialist",
                description:
                    "Especialista em JavaScript e TypeScript, construindo aplicações web escaláveis, microfrontends e design systems — do backend ao frontend, com foco em performance e experiência do usuário.",
                resume: "Baixar currículo",
                viewWork: "Ver projetos",
            },
            about: {
                title: "Um pouco sobre mim",
                quickFacts: "Resumo rápido",
                description1:
                    "Sou um desenvolvedor apaixonado por tecnologia, com mais de 5 anos de experiência construindo soluções modernas, escaláveis e de alta performance. Minha especialidade é o ecossistema JavaScript e TypeScript, do backend ao frontend, sempre com foco em qualidade, manutenibilidade e experiência do usuário.",
                description2:
                    "Atualmente atuo como Desenvolvedor Front-end na Viasoft, trabalhando com arquiteturas microfrontend e monolíticas usando Single-SPA, Webpack (Module Federation) e Vite. Participo do system design, definição de padrões de código, versionamento e releases, além da construção de design systems completos com React, Storybook e testes.",
                description3:
                    "No backend, tenho experiência com BFFs e microsserviços em Node.js, Express e NestJS. Meu trabalho cobre toda a cadeia de entrega — da modelagem de bancos à configuração de pipelines de CI/CD, testes e deploy em ambientes Linux com Docker e Nginx.",
                stats: {
                    years: "Anos de experiência",
                    projects: "Projetos entregues",
                    companies: "Empresas",
                },
                facts: [
                    "Florianópolis, Santa Catarina, Brasil",
                    "Atualmente na Viasoft (100% remoto)",
                    "Especialista em JavaScript & TypeScript",
                    "Foco em microfrontends e design systems",
                    "Idiomas: Português, Inglês e Espanhol",
                ],
            },
            experience: {
                title: "Minha trajetória",
                present: "Atual",
                present_short: "Atual",
                locationType: {
                    remote: "Remoto",
                    hybrid: "Híbrido",
                    onsite: "Presencial",
                },
                duration: {
                    year: "ano",
                    years: "anos",
                    month: "mês",
                    months: "meses",
                },
                items: {
                    viasoft:
                        "Desenvolvimento e manutenção de soluções micro frontend modulares com Single-SPA, Webpack (Module Federation) e Vite. Atuo em system design, configuração de import maps, versionamento e releases, contribuo no design system (Atomic Design, Storybook) e em pipelines de CI/CD com testes unitários, de integração e E2E.",
                    audacesMid:
                        "Arquitetura frontend monolítica, backend em microsserviços e BFF, com integrações a sistemas internos e externos (SAP, Superlógica, Bitrix). Gerenciei serviços AWS (S3, EC2, Lambda), ambientes Linux com Docker, PM2 e Nginx, modelagem de bancos relacionais e pipelines de CI/CD.",
                    audacesJunior:
                        "Desenvolvimento full stack de sistemas internos com Node.js e React, criação de integrações entre plataformas, modelagem de bancos relacionais e configuração de ambientes Linux com Docker e PM2. Participação ativa em code reviews, testes e correção de bugs.",
                    feeltech:
                        "Plataforma de recrutamento ágil ponta a ponta: definição de arquitetura de frontend e backend, componentes React reutilizáveis e design system com Styled Components, APIs REST em Node.js/TypeScript, integração com AWS e pipelines de CI/CD com testes automatizados.",
                },
            },
            skils: {
                title: "Habilidades",
                heading: "Tecnologias que eu uso",
                groups: {
                    frontend: "Frontend",
                    backend: "Backend",
                    devops: "DevOps & Cloud",
                    databases: "Banco de dados",
                    testing: "Testes & Qualidade",
                },
            },
            education: {
                title: "Formação",
                heading: "Educação",
                items: {
                    estacio: "Análise e Desenvolvimento de Sistemas",
                    ifsc: "Técnico em Desenvolvimento de Sistemas",
                },
            },
            repositorie: {
                title: "Projetos",
                heading: "Alguns dos meus projetos",
                stars: "estrelas",
                watching: "assistindo",
                forks: "forks",
                showMore: "Ver mais",
                showLess: "Ver menos",
                viewGithub: "Ver no GitHub",
                noDescription: "Sem descrição.",
                error: "Não consegui carregar os repositórios agora.",
                retry: "Tentar de novo",
            },
            contact: {
                eyebrow: "Vamos conversar",
                title: "Vamos construir algo juntos?",
                description:
                    "Estou aberto a novos projetos e oportunidades. Se quiser trocar uma ideia ou trabalhar comigo, é só chamar.",
                letsGo: "Falar no WhatsApp",
                whatsappMessage:
                    "Olá Eduardo, podemos conversar sobre um projeto?",
            },
        },
        footer: {
            copyright: "© 2026 Eduardo Martins. Todos os direitos reservados.",
            built: "Feito com React e muito café.",
        },
    },
};

export default ptBr;
