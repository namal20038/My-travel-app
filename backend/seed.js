const mongoose = require('mongoose');
const Attraction = require('./models/Attraction');

mongoose.connect('mongodb://localhost:27017/bandarawela_db');

const locations = [
    {
        name: "Lipton’s Seat",
        category: "Nature",
        description: "A famous viewpoint in Dambatenne tea estate.",
        distance: 18.0,
        openingHours: "5:00 AM - 5:00 PM",
        entryFee: "Rs. 250",
        imageUrl: "https://lh5.googleusercontent.com/p/AF1QipN3-v-K8B5M" // පින්තූරයේ Link එක මෙතනට දාන්න
    },
    {
        name: "Adisham Hall",
        category: "Heritage",
        description: "A Tudor-style mansion built in 1931.",
        distance: 4.5,
        openingHours: "9:00 AM - 4:00 PM",
        entryFee: "Rs. 150",
        imageUrl: "https://example.com/adisham.jpg"
    },
    {
        name: "Ravana Falls",
        category: "Water Attractions",
        description: "A popular waterfall close to the Ella-Wellawaya road.",
        distance: 12.0,
        openingHours: "24 Hours",
        entryFee: "Free",
        imageUrl: "https://example.com/ravana.jpg"
    }
    // ඉතිරි ස්ථාන 10 ම මේ ආකාරයටම image URL එක සමඟ ඇතුළත් කරන්න
];

const seedDB = async () => {
    try {
        await Attraction.deleteMany({}); 
        await Attraction.insertMany(locations);
        console.log("Success: Places with Images added to MongoDB!");
        process.exit();
    } catch (err) {
        console.log(err);
        process.exit(1);
    }
};

seedDB();