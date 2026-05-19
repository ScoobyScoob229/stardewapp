const STARDEW_DATA = {
    npcs: [
        {
            name: "Abigail",
            avatar: "abigail.png",
            birthday: "Fall 13",
            lovedGifts: ["Amethyst", "Banana Pudding", "Blackberry Cobbler", "Chocolate Cake", "Pufferfish", "Pumpkin", "Spicy Eel"],
            location: "Pierre's General Store",
            secret: "Enjoys playing her flute by the mountain lake on rainy afternoons."
        },
        {
            name: "Alex",
            avatar: "alex.png",
            birthday: "Summer 13",
            lovedGifts: ["Complete Breakfast", "Salmon Dinner"],
            location: "1 River Road",
            secret: "Hang out by the beach in summer to see him working out."
        },
        {
            name: "Caroline",
            avatar: "caroline.png",
            birthday: "Winter 7",
            lovedGifts: ["Fish Taco", "Green Tea", "Summer Spangle", "Tropical Curry"],
            location: "Pierre's General Store",
            secret: "Visit her private sunroom via the kitchen to unlock the Green Tea recipe."
        },
        {
            name: "Clint",
            avatar: "clint.png",
            birthday: "Winter 26",
            lovedGifts: ["Amethyst", "Aquamarine", "Artichoke Dip", "Emerald", "Fidus Gold", "Gold Bar", "Iridium Bar", "Jade", "Omni Geode", "Ruby", "Topaz"],
            location: "Blacksmith Shop",
            secret: "He has a massive crush on Emily but is too shy to say anything."
        },
        {
            name: "Demetrius",
            avatar: "demetrius.png",
            birthday: "Summer 19",
            lovedGifts: ["Bean Hotpot", "Ice Cream", "Rice Pudding", "Strawberry"],
            location: "24 Mountain Road (Science Lab)",
            secret: "A scientist who studies the local valley wildlife and valley ecosystem."
        },
        {
            name: "Dwarf",
            avatar: "dwarf.png",
            birthday: "Summer 22",
            lovedGifts: ["Amethyst", "Aquamarine", "Emerald", "Jade", "Lava Quartz", "Lemon Stone", "Omni Geode", "Ruby", "Topaz"],
            location: "The Mines (Eastern cave entrance)",
            secret: "You must find all 4 Dwarvish Scrolls to understand and talk to him."
        },
        {
            name: "Elliott",
            avatar: "elliott.png",
            birthday: "Autumn 5",
            lovedGifts: ["Crab Cakes", "Duck Feather", "Lobster", "Pomegranate", "Squid Ink", "Tom Kha Soup"],
            location: "Cabin on the Beach",
            secret: "A writer working on a novel. Spends late afternoons at the Stardrop Saloon."
        },
        {
            name: "Emily",
            avatar: "emily.png",
            birthday: "Spring 27",
            lovedGifts: ["Amethyst", "Aquamarine", "Cloth", "Emerald", "Jade", "Ruby", "Survival Burger", "Topaz"],
            location: "2 Willow Lane",
            secret: "She loves sewing and makes her own vibrant clothing in her room."
        },
        {
            name: "Evelyn",
            avatar: "evelyn.png",
            birthday: "Winter 20",
            lovedGifts: ["Beet", "Chocolate Cake", "Diamond", "Fairy Rose", "Stuffing", "Tulip"],
            location: "1 River Road",
            secret: "Affectionately called Granny. She bakes cookies for the entire town."
        },
        {
            name: "George",
            avatar: "george.png",
            birthday: "Autumn 24",
            lovedGifts: ["Fried Mushroom", "Leek"],
            location: "1 River Road",
            secret: "He seems grumpy at first, but warms up significantly if you give him Leeks."
        },
        {
            name: "Gus",
            avatar: "gus.png",
            birthday: "Summer 8",
            lovedGifts: ["Diamond", "Escargot", "Fish Taco", "Orange", "Tropical Curry"],
            location: "Stardrop Saloon",
            secret: "Owner and chef of the saloon. He values making everyone feel welcome."
        },
        {
            name: "Haley",
            avatar: "haley.png",
            birthday: "Spring 14",
            lovedGifts: ["Coconut", "Fruit Salad", "Pink Cake", "Sunflower"],
            location: "2 Willow Lane",
            secret: "DO NOT give her a Prismatic Shard! She is the only NPC who hates them."
        },
        {
            name: "Harvey",
            avatar: "harvey.png",
            birthday: "Winter 14",
            lovedGifts: ["Coffee", "Pickles", "Super Meal", "Truffle Oil", "Wine"],
            location: "Medical Clinic",
            secret: "The town doctor. He is terrified of heights despite loving aviation."
        },
        {
            name: "Jas",
            avatar: "jas.png",
            birthday: "Summer 4",
            lovedGifts: ["Fairy Rose", "Pink Cake", "Plum Pudding"],
            location: "Marnie's Ranch",
            secret: "A shy girl who can frequently be found skipping rope under the giant oak tree."
        },
        {
            name: "Jodi",
            avatar: "jodi.png",
            birthday: "Fall 11",
            lovedGifts: ["Chocolate Cake", "Crispy Bass", "Diamond", "Eggplant Parmesan", "Fried Eel", "Pancakes", "Rhubarb Pie", "Vegetable Medley"],
            location: "1 Willow Lane",
            secret: "A busy mother who manages her home while her husband Kent is away."
        },
        {
            name: "Kent",
            avatar: "kent.png",
            birthday: "Spring 4",
            lovedGifts: ["Fiddlehead Risotto", "Roasted Hazelnuts"],
            location: "1 Willow Lane",
            secret: "Returns to town in Year 2. Do not give him items that make popping sounds."
        },
        {
            name: "Krobus",
            avatar: "krobus.png",
            birthday: "Winter 1",
            lovedGifts: ["Diamond", "Iridium Bar", "Monster Essence", "Pumpkin", "Void Egg", "Void Mayonnaise"],
            location: "The Sewers",
            secret: "A friendly shadow monster. Can become your roommate!"
        },
        {
            name: "Leah",
            avatar: "leah.png",
            birthday: "Winter 23",
            lovedGifts: ["Goat Cheese", "Poppyseed Muffin", "Salad", "Stir-Fry", "Truffle", "Vegetable Medley", "Wine"],
            location: "Cottage south of Marnie's",
            secret: "An artist who loves foraging in the woods and sculpting near her river cottage."
        },
        {
            name: "Leo",
            avatar: "leo.png",
            birthday: "Summer 26",
            lovedGifts: ["Duck Feather", "Mango", "Ostrich Egg", "Poi"],
            location: "Ginger Island / Mountain Treehouse",
            secret: "Initially lives on Ginger Island with parrots. Moves to Pelican Town once befriended."
        },
        {
            name: "Lewis",
            avatar: "lewis.png",
            birthday: "Spring 7",
            lovedGifts: ["Autumn's Bounty", "Glazed Yams", "Hot Pepper", "Marrow Truffle", "Vegetable Medley"],
            location: "Mayor's Manor",
            secret: "The long-time town Mayor. He keeps a secret solid-gold statue of himself hidden."
        },
        {
            name: "Linus",
            avatar: "linus.png",
            birthday: "Winter 3",
            lovedGifts: ["Blueberry Tart", "Cactus Fruit", "Coconut", "Dish O' The Sea", "Yam"],
            location: "Tent near the Mines",
            secret: "A proud survivalist. Check the bushes near the Community Center for his lost basket."
        },
        {
            name: "Marnie",
            avatar: "marnie.png",
            birthday: "Fall 18",
            lovedGifts: ["Diamond", "Farmer's Lunch", "Pumpkin Pie", "Pink Cake"],
            location: "Marnie's Ranch",
            secret: "Runs the livestock shop. She shares a complicated secret romance with Mayor Lewis."
        },
        {
            name: "Maru",
            avatar: "maru.png",
            birthday: "Summer 10",
            lovedGifts: ["Battery Pack", "Cheese Cauliflower", "Diamond", "Gold Bar", "Iridium Bar", "Miner's Treat", "Pepper Poppers", "Rhubarb Pie", "Strawberry"],
            location: "Science Lab",
            secret: "An inventor who builds high-tech gadgets in her backyard workshop."
        },
        {
            name: "Pam",
            avatar: "pam.png",
            birthday: "Spring 18",
            lovedGifts: ["Beer", "Cactus Fruit", "Glazed Yams", "Mead", "Pale Ale", "Parsnip", "Parsnip Soup", "Piña Colada"],
            location: "Trailer near the River",
            secret: "Becomes the town bus driver once the Community Center Vault Room is repaired."
        },
        {
            name: "Penny",
            avatar: "penny.png",
            birthday: "Fall 2",
            lovedGifts: ["Diamond", "Emerald", "Melon", "Poppy", "Poppyseed Muffin", "Red Plate", "Roots Platter", "Sandfish", "Tom Kha Soup"],
            location: "Trailer near the River",
            secret: "She regularly takes Jas and Vincent to the library to tutor them."
        },
        {
            name: "Pierre",
            avatar: "pierre.png",
            birthday: "Spring 26",
            lovedGifts: ["Fried Squid"],
            location: "Pierre's General Store",
            secret: "He hides a 'secret stash' in his bedroom."
        },
        {
            name: "Robin",
            avatar: "robin.png",
            birthday: "Fall 21",
            lovedGifts: ["Goat Cheese", "Peach", "Spaghetti"],
            location: "Carpenter's Shop",
            secret: "The local carpenter. Bring her wood and stone to build new structures on your farm."
        },
        {
            name: "Sam",
            avatar: "sam.png",
            birthday: "Summer 17",
            lovedGifts: ["Cactus Fruit", "Maple Bar", "Pizza", "Tigerseye"],
            location: "1 Willow Lane",
            secret: "Practices his guitar in his room or skateboards near the Mayor's house."
        },
        {
            name: "Sandy",
            avatar: "sandy.png",
            birthday: "Fall 15",
            lovedGifts: ["Crocus", "Daffodil", "Sweet Pea", "Mango Sticky Rice"],
            location: "The Oasis (Calico Desert)",
            secret: "Runs the desert shop. She loves flower foraging gifts from Pelican Town."
        },
        {
            name: "Sebastian",
            avatar: "sebastian.png",
            birthday: "Winter 10",
            lovedGifts: ["Sashimi", "Obsidian", "Pumpkin Soup", "Void Egg"],
            location: "Carpenter's Shop (Basement)",
            secret: "He loves frogs and keeps a terrarium in his room after his 14-heart event."
        },
        {
            name: "Shane",
            avatar: "shane.png",
            birthday: "Spring 20",
            lovedGifts: ["Beer", "Hot Pepper", "Pepper Poppers", "Pizza"],
            location: "Marnie's Ranch",
            secret: "Reaching 8 hearts with Shane unlocks the legendary Blue Chickens!"
        },
        {
            name: "Vincent",
            avatar: "vincent.png",
            birthday: "Spring 10",
            lovedGifts: ["Cranberry Candy", "Ginger Ale", "Grape", "Pink Cake", "Snail"],
            location: "1 Willow Lane",
            secret: "Sam's little brother. He loves bugs, dirt, and hanging out at the beach playground."
        },
        {
            name: "Willy",
            avatar: "willy.png",
            birthday: "Summer 24",
            lovedGifts: ["Catfish", "Diamond", "Iridium Bar", "Mead", "Octopus", "Pumpkin", "Sea Cucumber", "Sturgeon"],
            location: "Fish Shop (Beach)",
            secret: "The local master fisherman. He keeps a boat that takes you to Ginger Island."
        },
        {
            name: "Wizard",
            avatar: "wizard.png",
            birthday: "Winter 17",
            lovedGifts: ["Purple Mushroom", "Solar Essence", "Super Cucumber", "Void Essence"],
            location: "Wizard's Tower (Cindersap Forest)",
            secret: "His true name is M. Rasmodius. He can alter your appearance via his basement shrine."
        }
    ],
    secrets: [
        {
            title: "Secret Note #19 Solution",
            description: "Start at the house at 1 Willow Lane (Jodi's house). Follow the arrow paths all the way to find a hidden solid gold Lewis statue behind his house!"
        },
        {
            title: "The Greenhouse Repair",
            description: "Complete all the Pantry bundles in the Community Center, or purchase it for 35,000g from the Joja Community Development Form."
        },
        {
            title: "The Legendary Fish Locations",
            description: "Crimsonfish (East Beach Pier, Summer), Angler (Bridge north of JojaMart, Fall), Legend (Mountain Lake log, Spring, Rainy), Glacierfish (Arrowhead Island south, Winter), Mutant Carp (The Sewers, Any Season)."
        },
        {
            title: "Unlocking the Casino",
            description: "Put a battery pack in the lockbox inside the bus tunnel to begin 'The Mysterious Qi' questline."
        }
    ]
};

const npcContainer = document.getElementById('npcContainer');
const secretContainer = document.getElementById('secretContainer');
const searchBar = document.getElementById('searchBar');
const npcTabBtn = document.getElementById('npcTabBtn');
const secretTabBtn = document.getElementById('secretTabBtn');

let currentTab = "npcs"; 

function renderNPCs(npcList) {
    npcContainer.innerHTML = ""; 
    
    if (npcList.length === 0) {
        npcContainer.innerHTML = "<p style='text-align:center; padding: 20px;'>No villagers found...</p>";
        return;
    }

    npcList.forEach(npc => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-header">
                <div class="avatar-box">
                    <img src="./images/${npc.avatar}" alt="${npc.name}">
                </div>
                <h3>${npc.name}</h3>
            </div>
            <div class="info-item"><strong>🎂 Birthday:</strong> ${npc.birthday}</div>
            <div class="info-item"><strong>📍 Location:</strong> ${npc.location}</div>
            <div class="info-item"><strong>🎁 Loved Gifts:</strong> ${npc.lovedGifts.join(', ')}</div>
            <div class="info-item" style="margin-top: 8px; font-style: italic; color: #555;">
                <strong>💡 Tip:</strong> ${npc.secret}
            </div>
        `;
        npcContainer.appendChild(card);
    });
}

function renderSecrets(secretList) {
    secretContainer.innerHTML = "";
    
    if (secretList.length === 0) {
        secretContainer.innerHTML = "<p style='text-align:center; padding: 20px;'>No secrets found...</p>";
        return;
    }

    secretList.forEach((secret, index) => {
        const isCompleted = localStorage.getItem(`secret-${index}`) === 'true';

        const card = document.createElement('div');
        card.className = 'card secret-item';
        card.innerHTML = `
            <input type="checkbox" class="pixel-checkbox" data-index="${index}" ${isCompleted ? 'checked' : ''}>
            <div>
                <h3 class="${isCompleted ? 'completed-text' : ''}">🔑 ${secret.title}</h3>
                <p style="margin-top: 6px; line-height: 1.2;" class="${isCompleted ? 'completed-text' : ''}">
                    ${secret.description}
                </p>
            </div>
        `;
        secretContainer.appendChild(card);
    });

    const checkboxes = secretContainer.querySelectorAll('.pixel-checkbox');
    checkboxes.forEach(box => {
        box.addEventListener('change', (e) => {
            const idx = e.target.getAttribute('data-index');
            const isChecked = e.target.checked;
            
            localStorage.setItem(`secret-${idx}`, isChecked);
            
            const parent = e.target.closest('.secret-item');
            const title = parent.querySelector('h3');
            const text = parent.querySelector('p');
            
            if (isChecked) {
                title.classList.add('completed-text');
                text.classList.add('completed-text');
            } else {
                title.classList.remove('completed-text');
                text.classList.remove('completed-text');
            }
        });
    });
}

function handleSearch() {
    const query = searchBar.value.toLowerCase();

    if (currentTab === "npcs") {
        const filteredNPCs = STARDEW_DATA.npcs.filter(npc => {
            return npc.name.toLowerCase().includes(query) || 
                   npc.lovedGifts.some(gift => gift.toLowerCase().includes(query));
        });
        renderNPCs(filteredNPCs);
    } else {
        const filteredSecrets = STARDEW_DATA.secrets.filter(secret => {
            return secret.title.toLowerCase().includes(query) || 
                   secret.description.toLowerCase().includes(query);
        });
        renderSecrets(filteredSecrets);
    }
}

searchBar.addEventListener('input', handleSearch);

npcTabBtn.addEventListener('click', () => {
    currentTab = "npcs";
    npcTabBtn.classList.add('active');
    secretTabBtn.classList.remove('active');
    npcContainer.classList.remove('hidden');
    secretContainer.classList.add('hidden');
    searchBar.value = ""; 
    renderNPCs(STARDEW_DATA.npcs);
});

secretTabBtn.addEventListener('click', () => {
    currentTab = "secrets";
    secretTabBtn.classList.add('active');
    npcTabBtn.classList.remove('active');
    secretContainer.classList.remove('hidden');
    npcContainer.classList.add('hidden');
    searchBar.value = ""; 
    renderSecrets(STARDEW_DATA.secrets);
});

renderNPCs(STARDEW_DATA.npcs);
renderSecrets(STARDEW_DATA.secrets);

if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js')
        .then(() => console.log("Offline mode activated!"))
        .catch((err) => console.log("Offline activation failed: ", err));
}
