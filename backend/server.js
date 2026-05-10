const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// 1. MongoDB Connection
// 'bandarawela_db' යනු ඔබේ database එකේ නමයි
mongoose.connect('mongodb://localhost:27017/bandarawela_db')
    .then(() => console.log("MongoDB Connected Successfully!"))
    .catch(err => console.error("MongoDB Connection Error: ", err));

// 2. Define Attraction Schema (ඔබේ SRS ලේඛනයට අනුව)
const attractionSchema = new mongoose.Schema({
    name: { type: String, required: true },
    category: { type: String, required: true },
    description: String,
    distance: Number,
    openingHours: String,
    entryFee: String,
    imageUrl: String
});

// Create Model
const Attraction = mongoose.model('Attraction', attractionSchema);

// 3. API Routes

// සියලුම සංචාරක ස්ථාන ලබාගැනීම (GET Method)
app.get('/api/attractions', async (req, res) => {
    try {
        const attractions = await Attraction.find();
        res.status(200).json(attractions);
    } catch (err) {
        res.status(500).json({ message: "දත්ත ලබාගැනීමේදී දෝෂයක් සිදුවිය", error: err.message });
    }
});

// එක් විශේෂිත ස්ථානයක විස්තර ලබාගැනීම (ID එක අනුව)
app.get('/api/attractions/:id', async (req, res) => {
    try {
        const attraction = await Attraction.findById(req.params.id);
        if (!attraction) return res.status(404).json({ message: "ස්ථානය සොයාගත නොහැකි විය" });
        res.status(200).json(attraction);
    } catch (err) {
        res.status(500).json({ message: "දෝෂයක් සිදුවිය", error: err.message });
    }
});

// 4. Server Port එක සැකසීම
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});