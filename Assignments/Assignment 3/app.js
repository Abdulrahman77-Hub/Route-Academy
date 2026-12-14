const express = require("express");
const fs = require("fs");
const app = express();
const PORT = 3000;
const FILE_PATH = "./users.json";

app.use(express.json());
const readUsers = () => {
const data = fs.readFileSync(FILE_PATH, "utf-8");
    return JSON.parse(data);
};

const writeUsers = (users) => {
    fs.writeFileSync(FILE_PATH, JSON.stringify(users, null, 2));
};

app.get("/user/filter", (req, res) => {
    const minAge = Number(req.query.minAge);
    const users = readUsers();
    const filteredUsers = users.filter((u) => u.age >= minAge);
if (filteredUsers.length === 0) {
    return res.status(404).json({ message: "no user found" });
}
res.json(filteredUsers);
});

app.get("/user", (req, res) => {
    const users = readUsers();
        res.json(users);
});

app.get("/user/getByName", (req, res) => {
const { name } = req.query;
const users = readUsers();
const user = users.find(
    (u) => u.name.toLowerCase() === String(name).toLowerCase()
);
if (!user) {
    return res.status(404).json({ message: "User name not found." });
}
res.json(user);
});
app.get("/user/:id", (req, res) => {
const users = readUsers();
const user = users.find((u) => u.id === Number(req.params.id));
if (!user) {
    return res.status(404).json({ message: "User not found." });
}

res.json(user);
});


app.patch("/user/:id", (req, res) => {
    const users = readUsers();
    const index = users.findIndex((u) => u.id === Number(req.params.id));

if (index === -1) {
    return res.status(404).json({ message: "User ID not found." });
}
const { name, age, email } = req.body;
const updatedFields = [];
if (name !== undefined) {
    users[index].name = name;
    updatedFields.push("name");
}
if (age !== undefined) {
    users[index].age = age;
    updatedFields.push("age");
}
if (email !== undefined) {
    users[index].email = email;
    updatedFields.push("email");
}
writeUsers(users);
res.json({ message: `User ${updatedFields.join(", ")} updated successfully.` });
});

app.delete("/user{/:id}", (req, res) => {
    const id = Number(req.params.id ?? req.body?.id);
const users = readUsers();
const index = users.findIndex((u) => u.id === id);
if (index === -1) {
    return res.status(404).json({ message: "User ID not found." });
}
users.splice(index, 1);
writeUsers(users);
res.json({ message: "User deleted successfully." });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

app.post("/user", (req, res) => {
    const { name, age, email } = req.body;

const users = readUsers();
const emailExists = users.some((user) => user.email === email);
    if (emailExists) {
        return res.status(409).json({ message: "Email already exists." });
}

const id = users.length ? users[users.length - 1].id + 1 : 1;
users.push({ id, name, age, email });
    writeUsers(users);
res.status(201).json({ message: "User added successfully." });
});

