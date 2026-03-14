const items = [

    {
        title: "SİCİL",
        category: "ROMAN",
        year: 2024,
        rating: 9,
        image: "images/sicil.jpg"
    },

    {
        title: "AZAR",
        category: "ROMAN",
        year: 2023,
        rating: 8,
        image: "images/azar.jpg"
    },

    {
        title: "Spor Yapmak",
        category: "hobi",
        year: 2024,
        rating: 8,
        image: "images/gym.jpg"
    },

    {
        title: "Kitap Okumak",
        category: "hobi",
        year: 2022,
        rating: 7,
        image: "images/kitab.jpg"
    },

    {
        title: "Flutter Öğrenmek",
        category: "Eğitim",
        year: 2023,
        rating: 9,
        image: "images/flutter.jpg"
    },

    {
        title: "Web Geliştirme",
        category: "Eğitim",
        year: 2023,
        rating: 8,
        image: "images/web.jpg"
    }

];


function showCards(data) {

    const container = document.getElementById("cardContainer");

    container.innerHTML = "";

    data.forEach(item => {

        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML =
            `
<img src="${item.image}" class="card-img">

<h3>${item.title}</h3>

<p>Kategori: ${item.category}</p>

<p>Yıl: ${item.year}</p>

<p>Puan: ${item.rating}</p>
`;

        container.appendChild(card);

    });

}

showCards(items);


function filterCategory(cat) {

    if (cat === "all") {
        showCards(items);
        return;
    }

    const filtered = items.filter(item => item.category === cat);

    showCards(filtered);

}

const sorted = [...items].sort((a, b) => b.rating - a.rating);

const titles = items.map(item => item.title);

const max = items.reduce((a, b) => a.rating > b.rating ? a : b);

const min = items.reduce((a, b) => a.rating < b.rating ? a : b);

console.log(sorted, titles, max, min);