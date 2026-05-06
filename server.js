const express = require('express');
const mysql = require('mysql2');

const app = express();
app.use(express.json());

// DB connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'product_db'
});

db.connect(err => {
    if (err) throw err;
    console.log("Database connected...");
});


// ================= CRUD =================

// CREATE product
app.post('/products', (req, res) => {
    const { name, price, quantity, category } = req.body;

    const sql = "INSERT INTO products (name, price, quantity, category) VALUES (?, ?, ?, ?)";
    db.query(sql, [name, price, quantity, category], (err, result) => {
        if (err) throw err;
        res.json({ message: "Product created", id: result.insertId });
    });
});


// READ all products
app.get('/products', (req, res) => {
    db.query("SELECT * FROM products", (err, results) => {
        if (err) throw err;
        res.json(results);
    });
});


// READ one product
app.get('/products/:id', (req, res) => {
    db.query("SELECT * FROM products WHERE id=?", [req.params.id], (err, result) => {
        if (err) throw err;
        res.json(result[0] || { message: "Product not found" });
    });
});


// UPDATE product
app.put('/products/:id', (req, res) => {
    const { name, price, quantity, category } = req.body;

    const sql = "UPDATE products SET name=?, price=?, quantity=?, category=? WHERE id=?";
    db.query(sql, [name, price, quantity, category, req.params.id], (err) => {
        if (err) throw err;
        res.json({ message: "Product updated" });
    });
});


// DELETE product
app.delete('/products/:id', (req, res) => {
    db.query("DELETE FROM products WHERE id=?", [req.params.id], (err) => {
        if (err) throw err;
        res.json({ message: "Product deleted" });
    });
});


// SERVER
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});