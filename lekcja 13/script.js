"use strict";

let stickers = [
    { name: "Lew", image: "obrazki/lew.png" },
    { name: "Leniwiec", image: "obrazki/leniwiec.png" },
    { name: "Wąż", image: "obrazki/wąż.png" },
    { name: "Żyrafa", image: "obrazki/żyrafa.png" },
    { name: "Leopard", image: "obrazki/lampart.png" },
    { name: "Niedźwiedź", image: "obrazki/niedźwiedź.png" }
];
let rarities = ["Pospolity", "Holo", "Legendarny", "Mityczny"];
let counter = 0;
let album = document.getElementById("album");

console.log(stickers[3]);
console.log(stickers.length);

function drawSticker()
{
    let index = Math.floor(Math.random() * stickers.length);
    let rarityIndex = Math.floor(Math.random() * rarities.length);
    return {
        animal: stickers[index],
        rarity: rarities[rarityIndex]
    };
}

function addToAlbum()
{
    let sticker = drawSticker();
    counter += 1;
    let card = document.createElement("div");
    card.className = "sticker-card";
    const rarityClasses = {
        "Pospolity": "rarity-common",
        "Holo": "rarity-holo",
        "Legendarny": "rarity-legendary",
        "Mityczny": "rarity-mythic"
    };
    card.classList.add(rarityClasses[sticker.rarity]);

    let number = document.createElement("span");
    number.className = "sticker-number";
    number.textContent = `#${counter}`;

    let image = document.createElement("img");
    image.className = "sticker-image";
    image.alt = sticker.animal.name;
    image.src = sticker.animal.image;

    let caption = document.createElement("div");
    caption.className = "sticker-caption";
    caption.textContent = sticker.animal.name;

    let rarity = document.createElement("div");
    rarity.className = "sticker-rarity";
    rarity.textContent = sticker.rarity;

    card.append(number, image, caption, rarity);
    album.append(card);
}

const button = document.getElementById("draw-btn");
button.addEventListener("click", addToAlbum);




