// ============================================
// PET VIDA MANSA - Products Database
// ============================================

const products = [
    // Rações para Cães
    {
        id: 1,
        name: "Ração Premium Golden para Cães Adultos 15kg",
        category: "racoes-caes",
        categoryName: "Rações Cães",
        pet: "caes",
        price: 189.90,
        oldPrice: 229.90,
        rating: 4.8,
        reviews: 324,
        badge: "sale",
        image: null,
        icon: "fas fa-bone",
        description: "Ração super premium para cães adultos de todas as raças. Rica em proteínas e nutrientes essenciais.",
        featured: true,
        bestSeller: true
    },
    {
        id: 2,
        name: "Ração Royal Canin Medium Adult 15kg",
        category: "racoes-caes",
        categoryName: "Rações Cães",
        pet: "caes",
        price: 289.90,
        oldPrice: null,
        rating: 4.9,
        reviews: 512,
        badge: null,
        image: null,
        icon: "fas fa-bone",
        description: "Ração para cães adultos de porte médio. Fórmula exclusiva para saúde digestiva.",
        featured: true,
        bestSeller: true
    },
    {
        id: 3,
        name: "Ração Pedigree Nutrição Essencial 20kg",
        category: "racoes-caes",
        categoryName: "Rações Cães",
        pet: "caes",
        price: 149.90,
        oldPrice: 179.90,
        rating: 4.5,
        reviews: 287,
        badge: "sale",
        image: null,
        icon: "fas fa-bone",
        description: "Ração completa com todos os nutrientes que seu cão precisa para uma vida saudável.",
        featured: false,
        bestSeller: true
    },
    {
        id: 4,
        name: "Ração GranPlus Menu Frango 15kg",
        category: "racoes-caes",
        categoryName: "Rações Cães",
        pet: "caes",
        price: 139.90,
        oldPrice: null,
        rating: 4.4,
        reviews: 198,
        badge: null,
        image: null,
        icon: "fas fa-bone",
        description: "Ração de alta qualidade com sabor frango para cães adultos.",
        featured: false,
        bestSeller: false
    },

    // Petiscos para Cães
    {
        id: 5,
        name: "Petisco Pedigree Dentastix 7 unidades",
        category: "petiscos-caes",
        categoryName: "Petiscos Cães",
        pet: "caes",
        price: 29.90,
        oldPrice: null,
        rating: 4.7,
        reviews: 456,
        badge: null,
        image: null,
        icon: "fas fa-cookie-bite",
        description: "Petisco que ajuda a limpar os dentes e refrescar o hálito do seu cão.",
        featured: true,
        bestSeller: true
    },
    {
        id: 6,
        name: "Bifinho de Carne 500g",
        category: "petiscos-caes",
        categoryName: "Petiscos Cães",
        pet: "caes",
        price: 24.90,
        oldPrice: 32.90,
        rating: 4.6,
        reviews: 312,
        badge: "sale",
        image: null,
        icon: "fas fa-cookie-bite",
        description: "Bifinho macio sabor carne, perfeito para petiscar e treinar.",
        featured: false,
        bestSeller: true
    },

    // Brinquedos para Cães
    {
        id: 7,
        name: "Bola de Borracha Resistente Kong",
        category: "brinquedos-caes",
        categoryName: "Brinquedos Cães",
        pet: "caes",
        price: 79.90,
        oldPrice: null,
        rating: 4.9,
        reviews: 289,
        badge: "new",
        image: null,
        icon: "fas fa-baseball-ball",
        description: "Bola super resistente ideal para cães que adoram morder e brincar.",
        featured: true,
        bestSeller: false
    },
    {
        id: 8,
        name: "Corda para Cabo de Guerra",
        category: "brinquedos-caes",
        categoryName: "Brinquedos Cães",
        pet: "caes",
        price: 34.90,
        oldPrice: null,
        rating: 4.5,
        reviews: 178,
        badge: null,
        image: null,
        icon: "fas fa-link",
        description: "Corda resistente para brincadeiras de cabo de guerra com seu pet.",
        featured: false,
        bestSeller: false
    },
    {
        id: 9,
        name: "Brinquedo Mordedor de Nylon",
        category: "brinquedos-caes",
        categoryName: "Brinquedos Cães",
        pet: "caes",
        price: 49.90,
        oldPrice: 59.90,
        rating: 4.7,
        reviews: 234,
        badge: "sale",
        image: null,
        icon: "fas fa-bone",
        description: "Mordedor resistente que ajuda na saúde bucal do seu cão.",
        featured: true,
        bestSeller: true
    },

    // Camas para Cães
    {
        id: 10,
        name: "Cama Pet Luxo Tamanho G",
        category: "camas-caes",
        categoryName: "Camas Cães",
        pet: "caes",
        price: 199.90,
        oldPrice: 249.90,
        rating: 4.8,
        reviews: 156,
        badge: "sale",
        image: null,
        icon: "fas fa-bed",
        description: "Cama confortável e macia para cães de grande porte.",
        featured: true,
        bestSeller: false
    },
    {
        id: 11,
        name: "Casinha de Madeira para Cães",
        category: "camas-caes",
        categoryName: "Camas Cães",
        pet: "caes",
        price: 349.90,
        oldPrice: null,
        rating: 4.6,
        reviews: 98,
        badge: null,
        image: null,
        icon: "fas fa-home",
        description: "Casinha de madeira tratada, ideal para áreas externas.",
        featured: false,
        bestSeller: false
    },

    // Coleiras e Guias
    {
        id: 12,
        name: "Coleira Peitoral Anti-Puxão",
        category: "coleiras-caes",
        categoryName: "Coleiras e Guias",
        pet: "caes",
        price: 89.90,
        oldPrice: null,
        rating: 4.9,
        reviews: 445,
        badge: "new",
        image: null,
        icon: "fas fa-ring",
        description: "Coleira peitoral que evita que o cão puxe durante o passeio.",
        featured: true,
        bestSeller: true
    },
    {
        id: 13,
        name: "Guia Retrátil 5 metros",
        category: "coleiras-caes",
        categoryName: "Coleiras e Guias",
        pet: "caes",
        price: 69.90,
        oldPrice: 89.90,
        rating: 4.4,
        reviews: 267,
        badge: "sale",
        image: null,
        icon: "fas fa-tape",
        description: "Guia retrátil com 5 metros de extensão para passeios mais livres.",
        featured: false,
        bestSeller: true
    },

    // Higiene Cães
    {
        id: 14,
        name: "Shampoo Neutro para Cães 500ml",
        category: "higiene-caes",
        categoryName: "Higiene Cães",
        pet: "caes",
        price: 29.90,
        oldPrice: null,
        rating: 4.6,
        reviews: 312,
        badge: null,
        image: null,
        icon: "fas fa-pump-soap",
        description: "Shampoo neutro que limpa e hidrata a pelagem do seu cão.",
        featured: false,
        bestSeller: true
    },
    {
        id: 15,
        name: "Kit Banho e Tosa Completo",
        category: "higiene-caes",
        categoryName: "Higiene Cães",
        pet: "caes",
        price: 149.90,
        oldPrice: 189.90,
        rating: 4.8,
        reviews: 178,
        badge: "sale",
        image: null,
        icon: "fas fa-cut",
        description: "Kit completo com tesoura, pente, escova e cortador de unha.",
        featured: true,
        bestSeller: false
    },

    // Rações para Gatos
    {
        id: 16,
        name: "Ração Whiskas Adultos Sabor Peixe 10kg",
        category: "racoes-gatos",
        categoryName: "Rações Gatos",
        pet: "gatos",
        price: 139.90,
        oldPrice: 159.90,
        rating: 4.7,
        reviews: 398,
        badge: "sale",
        image: null,
        icon: "fas fa-fish",
        description: "Ração completa sabor peixe para gatos adultos.",
        featured: true,
        bestSeller: true
    },
    {
        id: 17,
        name: "Ração Royal Canin Indoor 7.5kg",
        category: "racoes-gatos",
        categoryName: "Rações Gatos",
        pet: "gatos",
        price: 249.90,
        oldPrice: null,
        rating: 4.9,
        reviews: 567,
        badge: null,
        image: null,
        icon: "fas fa-fish",
        description: "Ração premium para gatos que vivem dentro de casa.",
        featured: true,
        bestSeller: true
    },
    {
        id: 18,
        name: "Ração PremieR Gatos Castrados 10kg",
        category: "racoes-gatos",
        categoryName: "Rações Gatos",
        pet: "gatos",
        price: 219.90,
        oldPrice: 259.90,
        rating: 4.8,
        reviews: 423,
        badge: "sale",
        image: null,
        icon: "fas fa-fish",
        description: "Ração especial para gatos castrados, controla o peso.",
        featured: false,
        bestSeller: true
    },

    // Petiscos para Gatos
    {
        id: 19,
        name: "Petisco Dreamies Sabor Frango 60g",
        category: "petiscos-gatos",
        categoryName: "Petiscos Gatos",
        pet: "gatos",
        price: 14.90,
        oldPrice: null,
        rating: 4.9,
        reviews: 534,
        badge: null,
        image: null,
        icon: "fas fa-cookie-bite",
        description: "Petisco crocante por fora e cremoso por dentro.",
        featured: true,
        bestSeller: true
    },
    {
        id: 20,
        name: "Sachê Whiskas Adultos 85g (Pack 12un)",
        category: "petiscos-gatos",
        categoryName: "Petiscos Gatos",
        pet: "gatos",
        price: 49.90,
        oldPrice: 59.90,
        rating: 4.7,
        reviews: 287,
        badge: "sale",
        image: null,
        icon: "fas fa-box",
        description: "Pack com 12 sachês de alimento úmido para gatos.",
        featured: false,
        bestSeller: true
    },

    // Brinquedos para Gatos
    {
        id: 21,
        name: "Varinha com Penas para Gatos",
        category: "brinquedos-gatos",
        categoryName: "Brinquedos Gatos",
        pet: "gatos",
        price: 24.90,
        oldPrice: null,
        rating: 4.6,
        reviews: 234,
        badge: null,
        image: null,
        icon: "fas fa-feather",
        description: "Varinha interativa com penas coloridas para estimular o instinto caçador.",
        featured: true,
        bestSeller: false
    },
    {
        id: 22,
        name: "Túnel para Gatos 3 Saídas",
        category: "brinquedos-gatos",
        categoryName: "Brinquedos Gatos",
        pet: "gatos",
        price: 69.90,
        oldPrice: 89.90,
        rating: 4.8,
        reviews: 189,
        badge: "sale",
        image: null,
        icon: "fas fa-circle",
        description: "Túnel divertido com 3 saídas para seu gato explorar.",
        featured: true,
        bestSeller: true
    },
    {
        id: 23,
        name: "Ratinho de Pelúcia com Catnip",
        category: "brinquedos-gatos",
        categoryName: "Brinquedos Gatos",
        pet: "gatos",
        price: 19.90,
        oldPrice: null,
        rating: 4.5,
        reviews: 345,
        badge: null,
        image: null,
        icon: "fas fa-mouse",
        description: "Ratinho de pelúcia recheado com catnip irresistível.",
        featured: false,
        bestSeller: true
    },

    // Arranhadores
    {
        id: 24,
        name: "Arranhador Torre com 3 Níveis",
        category: "arranhadores",
        categoryName: "Arranhadores",
        pet: "gatos",
        price: 289.90,
        oldPrice: 349.90,
        rating: 4.9,
        reviews: 267,
        badge: "sale",
        image: null,
        icon: "fas fa-tree",
        description: "Arranhador torre com 3 níveis, tocas e brinquedos pendurados.",
        featured: true,
        bestSeller: true
    },
    {
        id: 25,
        name: "Arranhador de Papelão Onda",
        category: "arranhadores",
        categoryName: "Arranhadores",
        pet: "gatos",
        price: 49.90,
        oldPrice: null,
        rating: 4.4,
        reviews: 198,
        badge: null,
        image: null,
        icon: "fas fa-wave-square",
        description: "Arranhador ecológico de papelão em formato de onda.",
        featured: false,
        bestSeller: false
    },

    // Camas para Gatos
    {
        id: 26,
        name: "Toca Iglu para Gatos",
        category: "camas-gatos",
        categoryName: "Camas Gatos",
        pet: "gatos",
        price: 119.90,
        oldPrice: 149.90,
        rating: 4.7,
        reviews: 212,
        badge: "sale",
        image: null,
        icon: "fas fa-igloo",
        description: "Toca quentinha formato iglu, perfeita para gatos que adoram se esconder.",
        featured: true,
        bestSeller: false
    },
    {
        id: 27,
        name: "Cama Suspensa para Janela",
        category: "camas-gatos",
        categoryName: "Camas Gatos",
        pet: "gatos",
        price: 89.90,
        oldPrice: null,
        rating: 4.8,
        reviews: 167,
        badge: "new",
        image: null,
        icon: "fas fa-window-maximize",
        description: "Cama suspensa que se fixa na janela com ventosas.",
        featured: true,
        bestSeller: true
    },

    // Higiene Gatos
    {
        id: 28,
        name: "Areia Higiênica Premium 4kg",
        category: "higiene-gatos",
        categoryName: "Higiene Gatos",
        pet: "gatos",
        price: 34.90,
        oldPrice: null,
        rating: 4.6,
        reviews: 456,
        badge: null,
        image: null,
        icon: "fas fa-box",
        description: "Areia higiênica de alta absorção com controle de odores.",
        featured: false,
        bestSeller: true
    },
    {
        id: 29,
        name: "Caixa de Areia Fechada com Filtro",
        category: "higiene-gatos",
        categoryName: "Higiene Gatos",
        pet: "gatos",
        price: 149.90,
        oldPrice: 179.90,
        rating: 4.8,
        reviews: 234,
        badge: "sale",
        image: null,
        icon: "fas fa-toilet",
        description: "Caixa de areia fechada com filtro de carvão que elimina odores.",
        featured: true,
        bestSeller: true
    },

    // Aves
    {
        id: 30,
        name: "Ração para Calopsita 500g",
        category: "aves",
        categoryName: "Aves",
        pet: "aves",
        price: 24.90,
        oldPrice: null,
        rating: 4.5,
        reviews: 123,
        badge: null,
        image: null,
        icon: "fas fa-dove",
        description: "Mistura de sementes especial para calopsitas.",
        featured: false,
        bestSeller: false
    },
    {
        id: 31,
        name: "Gaiola Grande para Pássaros",
        category: "aves",
        categoryName: "Aves",
        pet: "aves",
        price: 189.90,
        oldPrice: 229.90,
        rating: 4.7,
        reviews: 89,
        badge: "sale",
        image: null,
        icon: "fas fa-home",
        description: "Gaiola espaçosa com poleiros e comedouros inclusos.",
        featured: true,
        bestSeller: false
    },

    // Peixes
    {
        id: 32,
        name: "Ração para Peixes Tropicais 100g",
        category: "peixes",
        categoryName: "Peixes",
        pet: "peixes",
        price: 19.90,
        oldPrice: null,
        rating: 4.4,
        reviews: 167,
        badge: null,
        image: null,
        icon: "fas fa-fish",
        description: "Ração em flocos para peixes tropicais de aquário.",
        featured: false,
        bestSeller: false
    },
    {
        id: 33,
        name: "Aquário Completo 50 Litros",
        category: "peixes",
        categoryName: "Peixes",
        pet: "peixes",
        price: 299.90,
        oldPrice: 399.90,
        rating: 4.8,
        reviews: 78,
        badge: "sale",
        image: null,
        icon: "fas fa-water",
        description: "Kit aquário completo com filtro, iluminação e termostato.",
        featured: true,
        bestSeller: false
    },

    // Roedores
    {
        id: 34,
        name: "Ração para Hamster 500g",
        category: "roedores",
        categoryName: "Roedores",
        pet: "roedores",
        price: 22.90,
        oldPrice: null,
        rating: 4.5,
        reviews: 98,
        badge: null,
        image: null,
        icon: "fas fa-carrot",
        description: "Mistura nutritiva especial para hamsters.",
        featured: false,
        bestSeller: false
    },
    {
        id: 35,
        name: "Gaiola Hamster com Tubos",
        category: "roedores",
        categoryName: "Roedores",
        pet: "roedores",
        price: 159.90,
        oldPrice: 199.90,
        rating: 4.7,
        reviews: 67,
        badge: "sale",
        image: null,
        icon: "fas fa-home",
        description: "Gaiola colorida com tubos e acessórios para diversão.",
        featured: true,
        bestSeller: false
    },
    {
        id: 36,
        name: "Roda de Exercício para Hamster",
        category: "roedores",
        categoryName: "Roedores",
        pet: "roedores",
        price: 39.90,
        oldPrice: null,
        rating: 4.6,
        reviews: 145,
        badge: "new",
        image: null,
        icon: "fas fa-circle-notch",
        description: "Roda silenciosa para exercícios do seu hamster.",
        featured: false,
        bestSeller: true
    },

    // Farmácia
    {
        id: 37,
        name: "Antipulgas e Carrapatos Frontline",
        category: "farmacia",
        categoryName: "Farmácia",
        pet: "caes",
        price: 89.90,
        oldPrice: null,
        rating: 4.9,
        reviews: 567,
        badge: null,
        image: null,
        icon: "fas fa-shield-virus",
        description: "Proteção completa contra pulgas e carrapatos por 30 dias.",
        featured: true,
        bestSeller: true
    },
    {
        id: 38,
        name: "Vermífugo para Cães e Gatos",
        category: "farmacia",
        categoryName: "Farmácia",
        pet: "caes",
        price: 29.90,
        oldPrice: null,
        rating: 4.7,
        reviews: 345,
        badge: null,
        image: null,
        icon: "fas fa-pills",
        description: "Vermífugo de amplo espectro para cães e gatos.",
        featured: false,
        bestSeller: true
    },
    {
        id: 39,
        name: "Suplemento Vitamínico para Pets",
        category: "farmacia",
        categoryName: "Farmácia",
        pet: "caes",
        price: 49.90,
        oldPrice: 59.90,
        rating: 4.6,
        reviews: 198,
        badge: "sale",
        image: null,
        icon: "fas fa-capsules",
        description: "Suplemento completo com vitaminas e minerais essenciais.",
        featured: true,
        bestSeller: false
    },
    {
        id: 40,
        name: "Spray Cicatrizante para Pets",
        category: "farmacia",
        categoryName: "Farmácia",
        pet: "caes",
        price: 39.90,
        oldPrice: null,
        rating: 4.5,
        reviews: 123,
        badge: null,
        image: null,
        icon: "fas fa-spray-can",
        description: "Spray que auxilia na cicatrização de ferimentos.",
        featured: false,
        bestSeller: false
    }
];

// Function to get featured products
function getFeaturedProducts() {
    return products.filter(product => product.featured);
}

// Function to get best sellers
function getBestSellers() {
    return products.filter(product => product.bestSeller);
}

// Function to get products by category
function getProductsByCategory(category) {
    return products.filter(product => product.category === category || product.pet === category);
}

// Function to get product by ID
function getProductById(id) {
    return products.find(product => product.id === id);
}

// Function to search products
function searchProducts(query) {
    const searchTerm = query.toLowerCase();
    return products.filter(product =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.categoryName.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm)
    );
}

// Function to filter products
function filterProducts(filters) {
    let filtered = [...products];

    if (filters.category) {
        filtered = filtered.filter(p => p.category === filters.category || p.pet === filters.category);
    }

    if (filters.pet) {
        filtered = filtered.filter(p => p.pet === filters.pet);
    }

    if (filters.minPrice) {
        filtered = filtered.filter(p => p.price >= filters.minPrice);
    }

    if (filters.maxPrice) {
        filtered = filtered.filter(p => p.price <= filters.maxPrice);
    }

    if (filters.onSale) {
        filtered = filtered.filter(p => p.badge === 'sale');
    }

    if (filters.sortBy) {
        switch (filters.sortBy) {
            case 'price-asc':
                filtered.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                filtered.sort((a, b) => b.price - a.price);
                break;
            case 'name':
                filtered.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'rating':
                filtered.sort((a, b) => b.rating - a.rating);
                break;
            case 'vendidos':
                filtered.sort((a, b) => b.reviews - a.reviews);
                break;
        }
    }

    return filtered;
}

// Function to format price
function formatPrice(price) {
    return price.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

// Export for use in other files
window.products = products;
window.getFeaturedProducts = getFeaturedProducts;
window.getBestSellers = getBestSellers;
window.getProductsByCategory = getProductsByCategory;
window.getProductById = getProductById;
window.searchProducts = searchProducts;
window.filterProducts = filterProducts;
window.formatPrice = formatPrice;
