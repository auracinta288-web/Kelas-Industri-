const db = require("../config/db");

const Menu = {
    gettAll: (callback) => {
        db.query("SELECT * FROM menu", callback);
    },

    getById: (id, callback) => {
        db.query("SELECT * FROM menu WHERE id = ?", [id], callback);
    },

    create: (data, callback) => {
        db.query("INSERT INTO menu (nama, harga, foto) VALUE (?, ?, ?)", data, callback);
    },

    update: (id, data, callback) => {
        db.query(
            "UPDATE SET nama = ?, harga = ?, foto = ? WHERE id = ?", [...data, id], callback
        )
    },

    delete: (id, callback) => {
        db.query("DELETE FROM menu WHERE id = ?", [id], callback);
    }
}

