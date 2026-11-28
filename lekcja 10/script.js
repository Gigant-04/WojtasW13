"use strict";
let avatar = document.getElementById("avatar");
let name = document.getElementById("name");
let desc = document.getElementById("description");
let button = document.getElementById("toggle-btn");

button.addEventListener("click", function (){
    //name.textContent = "Red Villan"
    //desc.textContent = "Tryb : Villan"
    //avatar.src = "https://api.dicebear.com/11.x/voxel-bot/svg?backgroundColor=f4b8b8&bodyColor=a63f3f&accentColor=2e2e2e&screenColor=141414&glowColor=f26363&chestVariant=dial&eyesVariant=sleepy&mouthVariant=grill&topVariant=antenna&topProbability=100&chestProbability=100&borderRadius=20&seed=10nqd4wl"
    //document.body.classList.remove("hero");
    //document.body.classList.add("villain");

    let isHero = document.body.classList.contains("hero");

    if(isHero)
    {
        document.body.classList.replace("hero", "villain");
        name.textContent = "Red Villan";
        desc.textContent = "Tryb : Villan"
        avatar.src = "https://api.dicebear.com/11.x/voxel-bot/svg?backgroundColor=f4b8b8&bodyColor=a63f3f&accentColor=2e2e2e&screenColor=141414&glowColor=f26363&chestVariant=dial&eyesVariant=sleepy&mouthVariant=grill&topVariant=antenna&topProbability=100&chestProbability=100&borderRadius=20&seed=10nqd4wl"
    }
    else
    {
        document.body.classList.replace("villain", "hero");
        name.textContent = "Blue Hero";
        desc.textContent = "Tryb : Hero"
        avatar.src = "https://api.dicebear.com/11.x/voxel-bot/svg?backgroundColor=b6e3f4&bodyColor=3f74a6&accentColor=2e2e2e&screenColor=141414&glowColor=63e9f2&chestVariant=slot&eyesVariant=happy&mouthVariant=smile&topVariant=twin&topProbability=100&chestProbability=100&borderRadius=20&seed=10nqd4wl"
    }

});

let select = document.getElementById("mode-select");

select.addEventListener("change", function() {

    if (select.value === "0") {
        document.body.className = "hero";
        name.textContent = "Blue Hero";
        desc.textContent = "Tryb: Hero";
        avatar.src = "https://api.dicebear.com/11.x/voxel-bot/svg?backgroundColor=b6e3f4&bodyColor=3f74a6&accentColor=2e2e2e&screenColor=141414&glowColor=63e9f2&chestVariant=slot&eyesVariant=happy&mouthVariant=smile&topVariant=twin&topProbability=100&chestProbability=100&borderRadius=20&seed=10nqd4wl";
    }

    else if (select.value === "1") {
        document.body.className = "villain";
        name.textContent = "Red Villain";
        desc.textContent = "Tryb: Villain";
        avatar.src = "https://api.dicebear.com/11.x/voxel-bot/svg?backgroundColor=f4b8b8&bodyColor=a63f3f&accentColor=2e2e2e&screenColor=141414&glowColor=f26363&chestVariant=dial&eyesVariant=sleepy&mouthVariant=grill&topVariant=antenna&topProbability=100&chestProbability=100&borderRadius=20&seed=10nqd4wl";
    }

    else if (select.value === "2") {
        document.body.className = "civilian";
        name.textContent = "Yellow Civilian";
        desc.textContent = "Tryb: Civilian";
        avatar.src = "https://api.dicebear.com/11.x/voxel-bot/svg?backgroundColor=0f0f12&bodyColor=ffd43b&accentColor=212121&screenColor=161a21&glowColor=ffae00&eyesVariant=square&chestVariant=buttons&chestProbability=100&topVariant=siren&topProbability=100&borderRadius=20&seed=Felix";
    }

    else if (select.value === "3") {
        document.body.className = "soldier";
        name.textContent = "Green Soldier";
        desc.textContent = "Tryb: Soldier";
        avatar.src = "https://api.dicebear.com/11.x/voxel-bot/svg?backgroundColor=0f0f12&bodyColor=2b882c&accentColor=141414&screenColor=161a21&glowColor=00ff2a&eyesVariant=cyclops&chestVariant=vents&chestProbability=100&topVariant=studs&topProbability=100&borderRadius=20&mouthVariant=grill&seed=Felix";
    }

});
