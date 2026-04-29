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
        specs: { "Motor": "4 cilindros", "Color": "Negro Escorpión" }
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
        specs: { "Motor": "3 cilindros CP3", "Color": "Cyan Storm" }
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
        specs: { "Motor": "Monocilíndrico", "Color": "Blanco Puro" }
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
        specs: { "Motor": "Monocilíndrico", "Color": "Naranja" }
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
        specs: { "Motor": "Monocilíndrico FI", "Color": "Gris Granito" }
    }
];

const grid = document.getElementById('bike-grid');

function renderBikes() {
    grid.innerHTML = '';
    bikes.forEach(bike => {
        const card = document.createElement('div');
        card.className = 'bike-card';
        card.innerHTML = `
            <div class="bike-image"><img src="${bike.img}" alt="${bike.modelo}"></div>
            <div class="bike-info">
                <h3>${bike.marca} ${bike.modelo}</h3>
                <div class="price">${bike.precioStr} COP</div>
                <button class="btn-detalles" onclick="openModal(${bike.id})">VER DETALLES</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function openModal(id) {
    const bike = bikes.find(b => b.id === id);
    document.getElementById('modal-title').textContent = `${bike.marca} ${bike.modelo}`;
    document.getElementById('modal-price').textContent = bike.precioStr;
    document.getElementById('modal-image').innerHTML = `<img src="${bike.img}" style="width:100%; border-radius:8px;">`;
    
    const whatsappBtn = document.getElementById('modal-whatsapp-btn');
    const mensaje = encodeURIComponent(`Hola ZK Mendoza, quiero información de la ${bike.marca} ${bike.modelo}`);
    whatsappBtn.href = `https://api.whatsapp.com/send/?phone=573052807760&text=${mensaje}`;

    document.getElementById('bike-modal').classList.remove('hidden');
}

document.getElementById('close-modal').onclick = () => {
    document.getElementById('bike-modal').classList.add('hidden');
};

renderBikes();