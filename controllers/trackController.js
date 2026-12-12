const trackModel = require('../models/trackSchema');

// Adding to Track
const addFoodTrack = async (req, res) => {
    const userData = req.body;
    try {
        const data = await trackModel.create(userData);
        if (data) {
            return res.status(201).send({ message: "Food Item Added To Track SuccessFully" });
        }
        return res.status(400).send({ message: "Unable to add food track" });
    } catch (err) {
        console.log(err);
        return res.status(500).send({ message: "Server Failed TO Load" });
    }
};

// Track by User ID
const myTrack = async (req, res) => {
    const id = req.params.id;
    try {
        const data = await trackModel.find({ userId: id }).populate('foodId');
        return res.status(200).send(data);
    } catch (err) {
        console.log(err);
        return res.status(500).send({ message: "Server Failed TO Load" });
    }
};

// Tracking by date
const myTrackDate = async (req, res) => {
    const id = req.params.id;
    const udate = new Date(req.params.date);
    if (Number.isNaN(udate.getTime())) {
        return res.status(400).send({ message: "Invalid date format" });
    }

    const stringDate = udate.getDate() + "/" + (udate.getMonth() + 1) + "/" + udate.getFullYear();
    const localeDate = udate.toLocaleDateString();

    try {
        const data = await trackModel
            .find({ userId: id, date: { $in: [stringDate, localeDate] } })
            .populate('foodId');
        return res.status(200).send(data);
    } catch (err) {
        console.log(err);
        return res.status(500).send({ message: "Server Failed TO Load" });
    }
};

module.exports = { addFoodTrack, myTrack, myTrackDate };
