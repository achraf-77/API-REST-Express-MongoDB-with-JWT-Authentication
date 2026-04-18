const Client = require('../models/Client');

exports.createClient = async (req, res) => {
    try {
        const newClient = new Client(req.body);
        await newClient.save();
        res.status(201).json(newClient);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.getClients = async (req, res) => {
    try {
        const clients = await Client.find();
        res.status(200).json(clients);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// HADOU GHALIBAN KANOU NA9SIN:
exports.updateClient = async (req, res) => {
    try {
        const updated = await Client.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json(updated);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.deleteClient = async (req, res) => {
    try {
        await Client.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Client supprimé" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};