export function renderGallery(items) {
    const gallery = document.querySelector(".gallery");

    gallery.innerHTML = "";

    items.forEach(item => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${item.image}" alt="${item.title}">
            <h3>${item.title}</h3>
        `;

        gallery.appendChild(card);
    });
}