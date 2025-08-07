document.addEventListener("DOMContentLoaded", () => {
  // --- Elementos do DOM ---
  const propertiesGrid = document.getElementById("properties-grid");
  const searchInput = document.getElementById("search-input");

  // Auth e Sidenav
  const hamburgerBtn = document.getElementById("hamburger-btn");
  const sidenav = document.getElementById("sidenav");
  const closeNavBtn = document.getElementById("close-nav-btn");
  const userPanel = document.getElementById("user-panel");

  // Modal de Login
  const loginModal = document.getElementById("login-modal");
  const loginForm = document.getElementById("login-form");
  const closeLoginModalBtn = document.getElementById("login-modal-close-btn");

  // Modal de Cadastro
  const addPropertyBtn = document.getElementById("add-property-btn");
  const addPropertyModal = document.getElementById("add-property-modal");
  const closeAddModalBtn = document.getElementById("add-modal-close-btn");
  const addPropertyForm = document.getElementById("add-property-form");

  // Modal de Exclusão
  const confirmDeleteModal = document.getElementById("confirm-delete-modal");
  const confirmDeleteBtn = document.getElementById("confirm-delete-btn");
  const cancelDeleteBtn = document.getElementById("cancel-delete-btn");

  // --- Estado da Aplicação ---
  let isLoggedIn = false;
  let currentUser = null;
  let propertyToDeleteId = null;

  // --- Chave do localStorage ---
  const STORAGE_KEY = "imobiliaria_noir_properties";

  // --- Dados Iniciais ---
  const initialProperties = [
    {
      id: 1,
      title: "Loft Moderno no Centro",
      address: "Rua das Flores, 123 - Centro, São Paulo",
      price: "R$ 1.200.000",
      area: 120,
      bedrooms: 2,
      bathrooms: 2,
      description:
        "Um loft espetacular com pé-direito duplo, acabamentos industriais e uma vista incrível da cidade.",
      mainImage: "https://placehold.co/600x400/000000/FFFFFF?text=Loft+Moderno",
      gallery: [
        "https://placehold.co/300x200/000000/FFFFFF?text=Sala+de+Estar",
        "https://placehold.co/300x200/111111/FFFFFF?text=Cozinha",
      ],
    },
    {
      id: 2,
      title: "Casa de Campo com Piscina",
      address: "Estrada da Montanha, 789 - Vinhedo, São Paulo",
      price: "R$ 3.500.000",
      area: 450,
      bedrooms: 5,
      bathrooms: 6,
      description:
        "Refúgio perfeito cercado pela natureza. Esta casa de campo oferece total privacidade e uma piscina deslumbrante.",
      mainImage:
        "https://placehold.co/600x400/1a1a1a/FFFFFF?text=Casa+de+Campo",
      gallery: [
        "https://placehold.co/300x200/000000/FFFFFF?text=Piscina",
        "https://placehold.co/300x200/111111/FFFFFF?text=Área+Gourmet",
      ],
    },
    {
      id: 3,
      title: "Apartamento de Luxo Vista Mar",
      address: "Avenida Atlântica, 456 - Copacabana, Rio de Janeiro",
      price: "R$ 7.800.000",
      area: 300,
      bedrooms: 4,
      bathrooms: 5,
      description:
        "Viva o sonho carioca neste apartamento de altíssimo padrão com vista panorâmica para o mar.",
      mainImage:
        "https://placehold.co/600x400/2b2b2b/FFFFFF?text=Apto+Vista+Mar",
      gallery: [
        "https://placehold.co/300x200/000000/FFFFFF?text=Varanda",
        "https://placehold.co/300x200/111111/FFFFFF?text=Sala+de+Cinema",
      ],
    },
    {
      id: 4,
      title: "Cobertura Duplex com Jacuzzi",
      address: "Rua Oscar Freire, 999 - Jardins, São Paulo",
      price: "R$ 5.250.000",
      area: 250,
      bedrooms: 3,
      bathrooms: 4,
      description:
        "Cobertura duplex com design assinado, terraço com jacuzzi e vista 360 graus.",
      mainImage:
        "https://placehold.co/600x400/3c3c3c/FFFFFF?text=Cobertura+Duplex",
      gallery: [],
    },
    {
      id: 5,
      title: "Casa Minimalista em Condomínio",
      address: "Alameda dos Pássaros, 50 - Alphaville, Barueri",
      price: "R$ 4.100.000",
      area: 500,
      bedrooms: 4,
      bathrooms: 5,
      description:
        "Arquitetura minimalista com concreto aparente e vidro. Integração total entre os ambientes.",
      mainImage:
        "https://placehold.co/600x400/4d4d4d/FFFFFF?text=Casa+Minimalista",
      gallery: [],
    },
    {
      id: 6,
      title: "Estúdio Charmoso na Vila Madalena",
      address: "Rua Aspicuelta, 200 - Vila Madalena, São Paulo",
      price: "R$ 850.000",
      area: 55,
      bedrooms: 1,
      bathrooms: 1,
      description:
        "Estúdio compacto e funcional, perfeito para solteiros ou casais. Totalmente reformado.",
      mainImage:
        "https://placehold.co/600x400/5e5e5e/FFFFFF?text=Estúdio+Charmoso",
      gallery: [],
    },
    {
      id: 7,
      title: "Terreno Amplo em Itupeva",
      address: "Condomínio Ibi Aram, Lote 22 - Itupeva, São Paulo",
      price: "R$ 600.000",
      area: 1000,
      bedrooms: 0,
      bathrooms: 0,
      description:
        "Excelente terreno plano em condomínio fechado com lazer completo e segurança 24 horas. Pronto para construir.",
      mainImage:
        "https://placehold.co/600x400/6f6f6f/FFFFFF?text=Terreno+Itupeva",
      gallery: [],
    },
    {
      id: 8,
      title: "Casa Térrea no Litoral",
      address: "Rua da Praia, 10 - Maresias, São Sebastião",
      price: "R$ 2.100.000",
      area: 200,
      bedrooms: 3,
      bathrooms: 3,
      description:
        "Casa charmosa a poucos metros da praia de Maresias. Possui piscina privativa e área de churrasqueira.",
      mainImage: "https://placehold.co/600x400/8a8a8a/FFFFFF?text=Casa+Litoral",
      gallery: [],
    },
  ];

  // --- Funções de Dados ---
  function getProperties() {
    const properties = localStorage.getItem(STORAGE_KEY);
    if (properties) {
      return JSON.parse(properties);
    } else {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialProperties));
      return initialProperties;
    }
  }

  function saveProperties(properties) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(properties));
  }

  let allProperties = getProperties();

  // --- Funções de Renderização e UI ---
  function renderProperties(propertiesToRender) {
    propertiesGrid.innerHTML = "";
    if (propertiesToRender.length === 0) {
      propertiesGrid.innerHTML =
        '<p class="error-message">Nenhum imóvel encontrado.</p>';
      return;
    }

    propertiesToRender.forEach((prop, index) => {
      const wrapper = document.createElement("div");
      wrapper.className = "property-card-wrapper";

      const cardLink = document.createElement("a");
      cardLink.href = `detalhes.html?id=${prop.id}`;
      cardLink.className = "property-card";

      cardLink.innerHTML = `
                <div class="image-container">
                    <img src="${prop.mainImage}" alt="${prop.title}" onerror="this.onerror=null;this.src='https://placehold.co/600x400/000/fff?text=Imagem+Indisponível';">
                </div>
                <div class="property-card-content">
                    <h3>${prop.title}</h3>
                    <p class="address">${prop.address}</p>
                    <p class="price">${prop.price}</p>
                    <div class="features">
                        <span>${prop.area} m²</span>
                        <span>${prop.bedrooms} Quartos</span>
                        <span>${prop.bathrooms} Banheiros</span>
                    </div>
                </div>
            `;
      wrapper.appendChild(cardLink);

      if (isLoggedIn) {
        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.innerHTML = '<i class="fa-solid fa-trash"></i>';
        deleteButton.dataset.id = prop.id;
        wrapper.appendChild(deleteButton);
      }

      propertiesGrid.appendChild(wrapper);

      setTimeout(() => {
        cardLink.classList.add("visible");
      }, index * 100);
    });
  }

  function updateUIForAuthState() {
    if (isLoggedIn) {
      userPanel.innerHTML = `
                <p class="user-greeting">Olá, ${currentUser.name}!</p>
                <button id="logout-btn">Sair</button>
            `;
      document
        .getElementById("logout-btn")
        .addEventListener("click", handleLogout);
      addPropertyBtn.classList.remove("hidden");
    } else {
      userPanel.innerHTML =
        '<button id="login-btn">Entrar com sua Conta</button>';
      document.getElementById("login-btn").addEventListener("click", () => {
        loginModal.classList.add("active");
        closeSidenav();
      });
      addPropertyBtn.classList.add("hidden");
    }
    renderProperties(allProperties); // Re-renderiza para mostrar/esconder botões de exclusão
  }

  // --- Funções de Autenticação ---
  function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById("username-input").value;
    if (username) {
      isLoggedIn = true;
      currentUser = { name: username };
      sessionStorage.setItem("currentUser", JSON.stringify(currentUser));
      loginModal.classList.remove("active");
      updateUIForAuthState();
    }
  }

  function handleLogout() {
    isLoggedIn = false;
    currentUser = null;
    sessionStorage.removeItem("currentUser");
    closeSidenav();
    updateUIForAuthState();
  }

  function checkLoginStatus() {
    const user = sessionStorage.getItem("currentUser");
    if (user) {
      isLoggedIn = true;
      currentUser = JSON.parse(user);
    }
    updateUIForAuthState();
  }

  // --- Funções de Navegação e Modais ---
  function openSidenav() {
    sidenav.style.width = "250px";
  }
  function closeSidenav() {
    sidenav.style.width = "0";
  }

  // --- Lógica de Eventos ---
  hamburgerBtn.addEventListener("click", openSidenav);
  closeNavBtn.addEventListener("click", closeSidenav);
  loginForm.addEventListener("submit", handleLogin);
  closeLoginModalBtn.addEventListener("click", () =>
    loginModal.classList.remove("active")
  );

  addPropertyBtn.addEventListener("click", () =>
    addPropertyModal.classList.add("active")
  );
  closeAddModalBtn.addEventListener("click", () =>
    addPropertyModal.classList.remove("active")
  );

  // Pesquisa
  searchInput.addEventListener("input", (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filteredProperties = allProperties.filter(
      (prop) =>
        prop.title.toLowerCase().includes(searchTerm) ||
        prop.address.toLowerCase().includes(searchTerm)
    );
    renderProperties(filteredProperties);
  });

  // Cadastro de Imóvel
  addPropertyForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(addPropertyForm);
    const newProperty = {
      id: Date.now(),
      title: formData.get("title"),
      address: formData.get("address"),
      price: formData.get("price"),
      area: parseInt(formData.get("area")),
      bedrooms: parseInt(formData.get("bedrooms")),
      bathrooms: parseInt(formData.get("bathrooms")),
      description: formData.get("description"),
      mainImage: formData.get("mainImage"),
      gallery: formData.get("gallery")
        ? formData
            .get("gallery")
            .split(",")
            .map((url) => url.trim())
        : [],
    };

    allProperties.push(newProperty);
    saveProperties(allProperties);
    renderProperties(allProperties);
    addPropertyForm.reset();
    addPropertyModal.classList.remove("active");
  });

  // Deleção de Imóvel (com delegação de evento)
  propertiesGrid.addEventListener("click", (e) => {
    const deleteButton = e.target.closest(".delete-btn");
    if (deleteButton) {
      propertyToDeleteId = parseInt(deleteButton.dataset.id);
      confirmDeleteModal.classList.add("active");
    }
  });

  cancelDeleteBtn.addEventListener("click", () => {
    propertyToDeleteId = null;
    confirmDeleteModal.classList.remove("active");
  });

  confirmDeleteBtn.addEventListener("click", () => {
    if (propertyToDeleteId) {
      allProperties = allProperties.filter((p) => p.id !== propertyToDeleteId);
      saveProperties(allProperties);
      renderProperties(allProperties);
      propertyToDeleteId = null;
      confirmDeleteModal.classList.remove("active");
    }
  });

  // --- Inicialização ---
  checkLoginStatus();
});
