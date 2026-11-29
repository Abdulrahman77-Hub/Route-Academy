const path = require("node:path");
const fs = require("node:fs");
const os = require("node:os");
const zlib = require("node:zlib");
const EventEmitter = require("node:events");
const { pipeline } = require("node:stream");

// 1

const logFileInfo = () => {
    console.log({ File: __filename, Dir: __dirname });
};
logFileInfo();

// 2

const getFileName = (filePath) => path.basename(filePath);
console.log(getFileName("/user/files/report.pdf"));

// 3

const buildPath = (obj) => path.format(obj);
console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" }));

// 4
const getExtension = (filePath) => path.extname(filePath);
console.log(getExtension("/data/users.json"));

// 5
const parsePath = (filePath) => {
    const { name, ext } = path.parse(filePath);
    return { Name: name, Ext: ext };
};
console.log(parsePath("/pictures/trip/beach.jpg"));

// 6 
const isAbsolutePath = (filePath) => path.isAbsolute(filePath);
console.log(isAbsolutePath("/users/abdo/photo.png"));
console.log(isAbsolutePath("docs/notes.txt"));

// 7
const joinSegments = (...segments) => path.join(...segments);
console.log(joinSegments("src", "components", "App.js"));

// 8 
const resolvePath = (relativePath) => path.resolve(relativePath);
console.log(resolvePath("./index.js"));

// 9 
const joinTwoPaths = (path1, path2) => path.join(path1, path2);
console.log(joinTwoPaths("/users", "abdo/photo.png"));

// 10 

const deleteFileAsync = (filePath) => {
    fs.unlink(filePath, (err) => {
        if (err) {
    console.log("Error:", err.message);
    return;
    }
    console.log(`The ${path.basename(filePath)} is deleted.`);
    });
};
//deleteFileAsync("./old.txt");

// 11

const createFolderSync = (folderPath) => {
try {
    fs.mkdirSync(folderPath);
    console.log("Success");
} catch (err) {
    console.log("Error:", err.message);
}
};
createFolderSync("./my-folder");

// 12 
const startEmitter = new EventEmitter();

startEmitter.on("start", () => {
    console.log("Welcome event triggered!");
});

startEmitter.emit("start");

// 13
const loginEmitter = new EventEmitter();

loginEmitter.on("login", (username) => {
    console.log(`User logged in: ${username}`);
});

loginEmitter.emit("login", "Abdo");

// 14 
const readFileSyncAndLog = (filePath) => {
try {
    const content = fs.readFileSync(filePath, "utf-8");
    console.log("the file content =>", content);
} catch (err) {
    console.log("Error:", err.message);
}
};
readFileSyncAndLog("./notes.txt");

// 15
const writeFileAsync = (filePath, content) => {
fs.writeFile(filePath, content, (err) => {
    if (err) {
    console.log("Error:", err.message);
    return;
    }
    console.log("File written successfully");
});
};
writeFileAsync("./async.txt", "Async save");

// 16
const checkExists = (targetPath) => fs.existsSync(targetPath);
console.log(checkExists("./notes.txt"));
console.log(checkExists("./my-folder"));
console.log(checkExists("./not-here"));

// 17
const getOSInfo = () => ({ Platform: os.platform(), Arch: os.arch() });
console.log(getOSInfo());

// 18
const readInChunks = (filePath) => {
const readStream = fs.createReadStream(filePath, {
    encoding: "utf-8",
    highWaterMark: 16,
});

readStream.on("readable", () => {
let chunk;
while ((chunk = readStream.read()) !== null) {
    console.log("Chunk:", chunk);
    }
});

readStream.on("end", () => console.log("Finished reading file"));
readStream.on("error", (err) => console.log("Error:", err.message));
};
readInChunks("./big.txt");

// 19
const copyWithStreams = (source, dest) => {
const readStream = fs.createReadStream(source);
const writeStream = fs.createWriteStream(dest);

readStream.pipe(writeStream);

writeStream.on("finish", () => {
    console.log("File copied using streams");
});

readStream.on("error", (err) => console.log("Error:", err.message));
writeStream.on("error", (err) => console.log("Error:", err.message));
};
copyWithStreams("./source.txt", "./dest.txt");

// 20
const compressFile = (source, dest) => {pipeline(
    fs.createReadStream(source),
    zlib.createGzip(),
    fs.createWriteStream(dest),
    (err) => {
        if (err) {
        console.log("Pipeline failed:", err.message);
        return;
    }
        console.log("File compressed successfully");
    }
);
};
compressFile("./data.txt", "./data.txt.gz");