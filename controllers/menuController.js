const Menu = require("../models/menuModel");

exports.getAllMenus = (req, res) => {
    Menu.getAll((err, result) => {
        if (err) throw err;
        res.json(result);
    });
};

exports.getMenuById = (req, res) => {
    const id = req.params.id;
    Menu.getById(id, (err, result) => {
        if (err) throw err;
        res.json(result);
    });
}

exports.createMenu = (req, res) => {
    const { nama, harga } = req.body;
    const foto = req.file ? req.file.filename : null;
    Menu.create([nama, harga, foto], (err, result) => {
        if (err) throw err;
        res.json({ massage: "Menu create", id: result.insertId});
    });
};

exports.updateMenu = (req, res) => {
    const id = req.params.id;
    const { nama, harga } = req.body;
    const foto = req.file ? req.file.filename : null;

    Menu.update(id, [nama, harga, foto], (err, result) => {
        if (err) throw err;
        res.json({ message: 'Menu updated' });
    });
};

exports.deleteMenu = (req, res) => {
    const id = req.params.id;
    Menu.delete(id, (err, result) => {
        if (err) throw err;
        res.json({ message: 'Menu deleted' });
    });
};

 