const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Custom request logging middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`);
    next();
});

// In-memory collection
const items = [
    {
        "id": 1,
        "name": "RimWorld",
        "img": "../images/rimworld.jpg",
        "type": "colony sim",
        "description": "a colony management game that has a very big modding community meaning you can do anything from starting a murder cult to start a hotel and give free healthcare to all or even become a cartel",
        "price": 34.99,
        "rating": 95,
        "steamLink": "https://store.steampowered.com/app/294100/RimWorld/"

    },

    {
        "id": 2,
        "name": "Limbus Company",
        "img": "../images/limbus.jpg",
        "type": "gacha",
        "description": "2",
        "price": 0,
        "rating": 99,
        "steamLink": "https://store.steampowered.com/app/1973530/Limbus_Company/"
    },

    {
        "id": 3,
        "name": "Barotrauma",
        "img": "../images/capsule_616x353.jpg",
        "type": "survival horror",
        "description": "a co-op game where you and your crew manage a submarine doing missions on your way to the center of Europa ",
        "price": 34.99,
        "rating": 95,
        "steamLink": "https://store.steampowered.com/app/602960/Barotrauma/"
    },

    {
        "id": 4,
        "name": "Lobotomy Corporation | Monster Management Simulation",
        "img": "../images/LC.jpg",
        "type": "management simulation",
        "description": "lovotomy corporation (full title Lobotomy Corporation | Monster Management Simulation) is about managing a company that extracts energy from monsters. The game is inspired by the SCP Foundation and many consider its difficulty curve to be a wall. ive never beaten it but i still enjoyed it",
        "price": 24.99,
        "rating": 90,
        "steamLink": "https://store.steampowered.com/app/568220/Lobotomy_Corporation_Monster_Management_Simulation/"
    },

    {
        "id": 5,
        "name": "Library Of Ruina",
        "img": "../images/LoR.jpg",
        "type": "deck builder",
        "description": "library of runia is a card game that take place in the same universe as lobotomy corporation, and limbuscompany. it is a deck builder that the guinness world record holder for the Longest Video Game Campaign. it takes place after lobotomy corp but before limbus company. even if you arnt a big fan of games, id suggest watching somone play to see the story. it is also very difficult but not as bad of a dificulty curve as lobotomy corporation.",
        "price": 29.99,
        "rating": 95,
        "steamLink": "https://store.steampowered.com/app/1256670/Library_Of_Ruina/"
    },

    {
        "id": 6,
        "name": "Deadlock",
        "img": "../images/DL.jpg",
        "type": "moba",
        "description": "deadlock is a moba that is not even officaly out, yet is already one of the most played games on steam. this is because anyone can invite anyone to play it for free. it is home to a very unique cast of characters that range for psychopathic vapire to a bird that throws pillows. it is one of the more beginner friendly mobas. only downside is the comunity is full of crazy people.0",
        "price": null,
        "rating": 90,
        "steamLink": "https://store.steampowered.com/app/1422450/Deadlock/"
    }];

// Implement your REST endpoints here.
// GET 	/api/health 	Return status 200 and JSON containing {"status":"ok"}.
app.get("/api/health", (req, res) => {
    res.status(200).json({ status: "ok" });
});

// GET 	/api/items 	Return status 200 and a JSON array containing all items.
app.get("/api/items", (req, res) => {
    res.status(200).json(items);
});

// GET 	/api/items/:id 	Return one item matching the requested ID. Return status 404 if the item does not exist.
app.get("/api/items/:id", (req, res) => {
    const itemId = parseInt(req.params.id);
    const item = items.find((item) => item.id === itemId);

    if (item) {
        res.status(200).json(item);
    } else {
        res.status(404).json({ error: "Item not found" });
    }
});

// POST 	/api/items 	Read the JSON request body, generate a new unique numeric ID on the server, add the item to the array, and return the created object with status 201.
app.post("/api/items", (req, res) => {
    const newItem = {
        ...req.body,
        id: items.length > 0 ? Math.max(...items.map((item) => item.id)) + 1 : 1
    };
    items.push(newItem);
    res.status(201).json(newItem);
});

// PUT 	/api/items/:id 	Update an existing item using the JSON request body. Preserve the item's ID and return the updated object. Return status 404 if the item does not exist.
app.put("/api/items/:id", (req, res) => {
    const itemId = parseInt(req.params.id);
    const itemIndex = items.findIndex((item) => item.id === itemId);

    if (itemIndex !== -1) {
        const updatedItem = { ...items[itemIndex], ...req.body, id: itemId };
        items[itemIndex] = updatedItem;
        res.status(200).json(updatedItem);
    } else {
        res.status(404).json({ error: "Item not found" });
    }
});

// DELETE 	/api/items/:id 	Remove an existing item from the array. Return an appropriate success status (200 or 204). Return status 404 if the item does not exist.
app.delete("/api/items/:id", (req, res) => {
    const itemId = parseInt(req.params.id);
    const itemIndex = items.findIndex((item) => item.id === itemId);

    if (itemIndex !== -1) {
        items.splice(itemIndex, 1);
        res.status(204).send(); // No content
    } else {
        res.status(404).json({ error: "Item not found" });
    }
});

// Start the server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`API listening on port ${PORT}`);
});