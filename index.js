const express = require("express");
const app = express();
const PORT = 8000;
const pathAPI = `http://localhost:${PORT}`;

// Middleware untuk parsing JSON body
app.use(express.json());

// 🧱 Simulasi database pakai array
let users = [
  { id: 1, name: "Rai Restu", email: "rai.restu@gmail.com", password: "rai123" },
  { id: 2, name: "Faiz Ramdhan", email: "faiz.ramdhan@gmail.com", password: "faiz123" },
  { id: 3, name: "Naufal Akbar", email: "naufal.akbar@gmail.com", password: "naufal123" },
  { id: 4, name: "Rasya Putra", email: "rasya.putra@gmail.com", password: "rasya123" },
  { id: 5, name: "Fadhil Hidayat", email: "fadhil.hidayat@gmail.com", password: "fadhil123" },
  { id: 6, name: "Salsa Anindya", email: "salsa.anindya@gmail.com", password: "salsa123" },
  { id: 7, name: "Dinda Rahma", email: "dinda.rahma@gmail.com", password: "dinda123" },
  { id: 8, name: "Bima Satya", email: "bima.satya@gmail.com", password: "bima123" },
  { id: 9, name: "Tegar Maulana", email: "tegar.maulana@gmail.com", password: "tegar123" },
  { id: 10, name: "Aulia Zahra", email: "aulia.zahra@gmail.com", password: "aulia123" },
];

// --- 🌐 ROUTES DASAR ---
app.get("/", (req, res) => {
  res.send("welcome my node.js ");
});

app.get("/about", (req, res) => {
  res.send("hi, im RAI RESTU PAMA ");
});

app.get("/hello", (req, res) => {
  res.send("Hello from Express JS");
});

// --- 👇 CRUD USERS (tanpa database) ---
// --- 👇 CRUD USERS (tanpa database) ---

// 🟢 GET semua user
app.get("/users", (req, res) => {
  res.json({
    message: "List of users",
    data: users,
  });
});

// 🔵 GET user by id
app.get("/users/:id", (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find((u) => u.id === userId);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({
    message: "User found",
    data: user,
  });
});

// 🟡 POST (Tambah user baru)
app.post("/users", (req, res) => {
  const { name, email, password } = req.body;

  // Validasi field
  if (!name || !email || !password) {
    return res.status(400).json({
      message: "Name, email, dan password wajib diisi",
    });
  }

  // Cek email duplikat
  const emailExists = users.find((u) => u.email === email);
  if (emailExists) {
    return res.status(400).json({
      message: "Email sudah terdaftar",
    });
  }

  // Buat user baru
  const newUser = {
    id: users.length + 1,
    name,
    email,
    password,
  };

  users.push(newUser);

  res.status(201).json({
    message: "User added successfully",
    data: newUser,
  });
});

// 🟠 PUT (Update user)
app.put("/users/:id", (req, res) => {
  const userId = parseInt(req.params.id);
  const { name, email, password } = req.body;
  const userIndex = users.findIndex((u) => u.id === userId);

  if (userIndex === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  // Cegah email duplikat ke user lain
  if (email) {
    const emailExists = users.find((u) => u.email === email && u.id !== userId);
    if (emailExists) {
      return res.status(400).json({
        message: "Email is already used by another user",
      });
    }
  }

  // Update data user
  users[userIndex] = {
    ...users[userIndex],
    name: name || users[userIndex].name,
    email: email || users[userIndex].email,
    password: password || users[userIndex].password, // 🔥 password ikut diupdate
  };

  res.json({
    message: "User updated successfully",
    data: users[userIndex],
  });
});

// 🔴 DELETE (Hapus user)
app.delete("/users/:id", (req, res) => {
  const userId = parseInt(req.params.id);
  const userIndex = users.findIndex((u) => u.id === userId);

  if (userIndex === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  const deletedUser = users.splice(userIndex, 1);

  res.json({
    message: "User deleted successfully",
    data: deletedUser[0],
  });
});

// --- ⚠️ ROUTE NOT FOUND (kalau endpoint gak dikenali) ---
app.use((req, res) => {
  res.status(404).json({
    message: "Endpoint not found. Please check your URL.",
  });
});

// --- 🚀 START SERVER ---
app.listen(PORT, () => {
  console.log(`✅ Server running at ${pathAPI}`);
});
