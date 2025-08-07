document.addEventListener("DOMContentLoaded", () => {
  const detailsContainer = document.getElementById("details-container");
  const propertyTitleHeader = document.getElementById("property-title-header");
  const STORAGE_KEY = "imobiliaria_noir_properties";

  function getProperties() {
    const properties = localStorage.getItem(STORAGE_KEY);
    return properties ? JSON.parse(properties) : [];
  }

  function renderPropertyDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const propertyId = parseInt(urlParams.get("id"));

    if (!propertyId) {
      detailsContainer.innerHTML =
        '<p class="error-message">ID do imóvel não fornecido.</p>';
      return;
    }

    const allProperties = getProperties();
    const property = allProperties.find((p) => p.id === propertyId);

    if (!property) {
      detailsContainer.innerHTML =
        '<p class="error-message">Imóvel não encontrado.</p>';
      return;
    }

    propertyTitleHeader.textContent = property.title;

    let galleryHTML =
      property.gallery && property.gallery.length > 0
        ? property.gallery
            .map(
              (imgUrl) =>
                `<img src="${imgUrl}" alt="Galeria do imóvel ${property.title}" onerror="this.onerror=null;this.src='https://placehold.co/300x200/000/fff?text=Erro';">`
            )
            .join("")
        : "<p>Nenhuma imagem na galeria.</p>";

    detailsContainer.innerHTML = `
            <img src="${property.mainImage}" alt="${property.title}" class="main-image-details" onerror="this.onerror=null;this.src='https://placehold.co/800x500/000/fff?text=Imagem+Indisponível';">
            <h2>${property.title}</h2>
            <p class="address">${property.address}</p>
            <p class="price">${property.price}</p>
            
            <h3>Galeria de Fotos</h3>
            <div class="modal-gallery">
                ${galleryHTML}
            </div>

            <h3>Detalhes do Imóvel</h3>
            <div class="modal-details">
                <p><strong>Descrição:</strong> ${property.description}</p>
                <p><strong>Área:</strong> ${property.area} m²</p>
                <p><strong>Quartos:</strong> ${property.bedrooms}</p>
                <p><strong>Banheiros:</strong> ${property.bathrooms}</p>
            </div>
        `;
  }

  renderPropertyDetails();
});
