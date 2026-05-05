const cont = document.getElementById("container")

async function getData() {
    try {
        const response = await fetch('https://69f46881bd2396bf5310d671.mockapi.io/tovar');

        if (!response.ok) {
            throw new Error('Ошибка сети');
        }

        const data = await response.json();

        cont.innerHTML = ""; //

        data.forEach(tovar => {
            const card = document.createElement("div");
            card.className = "card";

            const title = document.createElement("h1");
            title.textContent = `Номер товара: ${tovar.id}`;

            const shop = document.createElement("h2");
            shop.textContent = `Магазин: ${tovar.shop}`;

            const name = document.createElement("p");
            name.textContent = `Название товара: ${tovar.name}`;

            const price = document.createElement("p");
            price.textContent = `Цена товара: ${tovar.price}`;

            const image = document.createElement("img");
            image.style.maxWidth = "600px"
            image.style.maxHeight = "400px"
            image.style.borderRadius = "20px"
            image.src = `${tovar.image}`;

            card.append(title, shop, name, price, image);
            cont.appendChild(card);
        });

    } catch (error) {
        console.error('Ошибка:', error);
    }
}

    getData();

