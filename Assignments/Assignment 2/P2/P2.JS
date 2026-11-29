const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const PORT = 3000;
const USERS_FILE = path.join(__dirname, "users.json");

const readUsers = () => JSON.parse(fs.readFileSync(USERS_FILE, "utf-8"));
const writeUsers = (users) =>
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));

const sendJSON = (res, status, data) => {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(data));
};

const getBody = (req) =>
new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
        try {
        resolve(body ? JSON.parse(body) : {});
    } catch {
        reject(new Error("Invalid JSON"));
    }
    });
});

const server = http.createServer(async (req, res) => {
const { pathname } = new URL(req.url, `http://${req.headers.host}`);
const segments = pathname.split("/").filter(Boolean);
const [resource, idParam] = segments;
const method = req.method;

try {
    if (method === "POST" && resource === "user" && !idParam) {
        const { name, age, email } = await getBody(req);

    if (!name || age === undefined || !email) {
        return sendJSON(res, 400, { message: "name, age and email are required." });
    }
    const users = readUsers();
    const emailExists = users.some(
        (u) => u.email.toLowerCase() === String(email).toLowerCase()
    );
    if (emailExists) {
        return sendJSON(res, 409, { message: "Email already exists." });
    }

    const nextId = users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1;
    users.push({ id: nextId, name, age, email });
    writeUsers(users);

    return sendJSON(res, 201, { message: "User added successfully." });
    }
    if (method === "GET" && resource === "user" && !idParam) {
        return sendJSON(res, 200, readUsers());
    }
    if (method === "GET" && resource === "user" && idParam) {
        const user = readUsers().find((u) => u.id === Number(idParam));

    if (!user) {
        return sendJSON(res, 404, { message: "User not found." });
    }

    return sendJSON(res, 200, user);
    }
 // 2) update name
    if (method === "PATCH" && resource === "user" && idParam) {
        const body = await getBody(req);
        const users = readUsers();
        const index = users.findIndex((u) => u.id === Number(idParam));

    if (index === -1) {
        return sendJSON(res, 404, { message: "User ID not found." });
    }

    const allowed = ["name", "age", "email"];
    const fields = allowed.filter((f) => body[f] !== undefined);

    if (fields.length === 0) {
        return sendJSON(res, 400, {
            message: "Provide at least one of: name, age, email.",
        });
    }

    if (body.email !== undefined) {
        const taken = users.some(
            (u, i) =>
            i !== index && u.email.toLowerCase() === String(body.email).toLowerCase()
        );
        if (taken) {
        return sendJSON(res, 409, { message: "Email already exists." });
        }
    }

    fields.forEach((f) => (users[index][f] = body[f]));
    writeUsers(users);

    const what = fields.length === 1 ? fields[0] : fields.join(", ");
    return sendJSON(res, 200, { message: `User ${what} updated successfully.` });
    }
 // 3) delete a user
    if (method === "DELETE" && resource === "user" && idParam) {
        const users = readUsers();
        const index = users.findIndex((u) => u.id === Number(idParam));

    if (index === -1) {
        return sendJSON(res, 404, { message: "User ID not found." });
    }

    users.splice(index, 1);
    writeUsers(users);

    return sendJSON(res, 200, { message: "User deleted successfully." });
    }
    return sendJSON(res, 404, { message: "Route not found." });
} catch (err) {
    if (err.message === "Invalid JSON") {
        return sendJSON(res, 400, { message: "Invalid JSON body." });
    }
    return sendJSON(res, 500, { message: "Internal server error." });
}
});

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});