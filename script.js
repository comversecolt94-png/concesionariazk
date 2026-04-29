const bikes = [
    {
        id: 1,
        marca: "Honda",
        modelo: "CB1000R",
        anio: 2024,
        precioStr: "$ 68.000.000",
        estado: "Nueva",
        cilindraje: "998cc",
        km: 0,
        img: "hondacb1000r2024.jpg",
        specs: { "Motor": "4 cilindros", "Color": "Negro Escorpión", "Frenos": "ABS Doble Canal", "Peso": "212 kg" }
    },
    {
        id: 2,
        marca: "Yamaha",
        modelo: "MT-09",
        anio: 2024,
        precioStr: "$ 52.000.000",
        estado: "Nueva",
        cilindraje: "890cc",
        km: 0,
        img: "yamahamt092024.jpg",
        specs: { "Motor": "3 cilindros CP3", "Color": "Cyan Storm", "Potencia": "119 CV", "Torque": "93 Nm" }
    },
    {
        id: 3,
        marca: "Suzuki",
        modelo: "DR650",
        anio: 2024,
        precioStr: "$ 36.000.000",
        estado: "Usada",
        cilindraje: "644cc",
        km: 2500,
        img: "suzukidr6502024.jpg",
        specs: { "Motor": "Monocilíndrico", "Color": "Blanco Puro", "Refrigeración": "Aire/Aceite", "Arranque": "Eléctrico" }
    },
    {
        id: 4,
        marca: "KTM",
        modelo: "Duke 390",
        anio: 2024,
        precioStr: "$ 29.000.000",
        estado: "Nueva",
        cilindraje: "373cc",
        km: 0,
        img: "ktmduke3902024.jpg",
        specs: { "Motor": "Monocilíndrico", "Color": "Naranja", "Iluminación": "LED", "Embrague": "Anti-rebote" }
    },
    {
        id: 5,
        marca: "Bajaj",
        modelo: "Pulsar NS200 FI",
        anio: 2023,
        precioStr: "$ 13.500.000",
        estado: "Usada",
        cilindraje: "199cc",
        km: 8000,
        img: "bajajpulsarns200fi2023.jpg",
        specs: { "Motor": "Monocilíndrico FI", "Color": "Gris Granito", "Potencia": "24.1 HP", "Transmisión": "6 Velocidades" }
    }
];

const grid = document.getElementById('bike-grid');
const brandSelect = document.getElementById('brand-select');
const filterButtons = document.querySelectorAll('.filter-btn');

let currentBrand = 'Todas';
let currentStatus = 'Todas';

function renderBikes() {
    grid.innerHTML = '';
    const filtered = bikes.filter(bike => {
        const matchBrand = currentBrand === 'Todas' || bike.marca === currentBrand;
        const matchStatus = currentStatus === 'Todas' || bike.estado === currentStatus;
        return matchBrand && matchStatus;
    });

    if (filtered.length === 0) {
        grid.innerHTML = '<p class="no-results">No se encontraron motos con esos filtros.</p>';
        return;
    }

    filtered.forEach(bike => {
        const card = document.createElement('div');
        card.className = 'bike-card';
        card.innerHTML = `
            <div class="bike-image">
                <span class="card-badge">${bike.estado}</span>
                <img src="${bike.img}" alt="${bike.modelo}" onerror="this.src='https://via.placeholder.com/400x300?text=Moto'">
            </div>
            <div class="bike-info">
                <h3>${bike.marca} ${bike.modelo}</h3>
                <p>${bike.cilindraje} • Mod. ${bike.anio}</p>
                <div class="price">${bike.precioStr}</div>
                <button class="btn-detalles" onclick="openModal(${bike.id})">DETALLES TÉCNICOS</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Filtro por Marca
brandSelect.addEventListener('change', (e) => {
    currentBrand = e.target.value;
    renderBikes();
});

// Filtro por Estado (Nueva/Usada)
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentStatus = btn.getAttribute('data-estado');
        renderBikes();
    });
});

window.openModal = function(id) {
    const bike = bikes.find(b => b.id === id);
    const modal = document.getElementById('bike-modal');
    
    document.getElementById('modal-title').textContent = `${bike.marca} ${bike.modelo} ${bike.anio}`;
    document.getElementById('modal-price').textContent = bike.precioStr + " COP";
    document.getElementById('modal-badge').textContent = bike.estado;
    document.getElementById('modal-image').innerHTML = `<img src="${bike.img}" onerror="this.src='https://via.placeholder.com/600x400?text=Imagen+No+Disponible'">`;
    
    // Inyectar Especificaciones dinámicamente
    const specsContainer = document.getElementById('modal-specs');
    specsContainer.innerHTML = `
        <div class="spec-item"><strong>Cilindraje:</strong> <span>${bike.cilindraje}</span></div>
        <div class="spec-item"><strong>Kilometraje:</strong> <span>${bike.km} km</span></div>
    `;
    
    for (const [key, value] of Object.entries(bike.specs)) {
        specsContainer.innerHTML += `<div class="spec-item"><strong>${key}:</strong> <span>${value}</span></div>`;
    }

    const whatsappBtn = document.getElementById('modal-whatsapp-btn');
    const mensaje = encodeURIComponent(`Hola ZK Mendoza, estoy interesado en la ${bike.marca} ${bike.modelo} ${bike.anio}. ¿Podrían darme más información?`);
    whatsappBtn.href = `https://api.whatsapp.com/send/?phone=573052807760&text=${mensaje}`;

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

document.getElementById('close-modal').onclick = () => {
    document.getElementById('bike-modal').classList.add('hidden');
    document.body.style.overflow = 'auto';
};

// Cerrar modal al hacer clic fuera
window.onclick = (event) => {
    const modal = document.getElementById('bike-modal');
    if (event.target == modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
}

renderBikes();