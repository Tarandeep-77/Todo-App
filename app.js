const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();
const session = require("express-session");
const multer = require("multer");

app.set("view engine", "ejs");


const storage = multer.diskStorage({
    destination: function(req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function(req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });
// app.use(express.static("uploads"));

app.use(express.urlencoded({ extended: true }));

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const authRoutes = require("./routes/auth");
const todoRoutes = require("./routes/todo");

// const controllers = require('./controllers/auth');

app.use(express.json()); // Middleware to parse JSON data 
app.use(express.static(path.join(__dirname, "public"))); // for static files


app.use(
    session({
        secret: 'taran0704',
        resave: false,
        saveUninitialized: true,
        cookie: { secure: false }
    })
);

//Middleware to check user is authenticated or not


// app.get("/", (req, res) => {
//     res.sendFile(path.join(__dirname, "views", "signin.html"));
// });

// app.get("/signin", (req, res) => {
//     res.sendFile(path.join(__dirname, "views", "signin.html"));
// });

// app.get("/signup", (req, res) => {
//     res.sendFile(path.join(__dirname, "views", "signup.html"));
// });

// app.get("/todo", isAuthenticated, (req, res) => {
//     console.log("Session name:", req.session.name);
//     res.sendFile(path.join(__dirname, "views/todo.html"));
// });


// app.post("/signup", controllers.handleSignUp);
// app.post("/signin", controllers.handleSignIn);
// app.post("/getTasks", controllers.handleGetTasks);
// app.post("/saveTasks", controllers.handleSaveTasks);
// app.patch("/toggleTasks", controllers.handleToggleTask);
// app.put("/editTasks", controllers.handleEditTask);
// app.delete("/deleteTasks", controllers.handleDeleteTask);

app.get("/ejsDemo", (req, res) => {
    res.render("ejsDemo", { name: "Taranpreet" });
})


app.post('/uploadImage', upload.single('uploading'), (req, res) => {
    const taskId = req.body.id;
    const filePath = req.file.path;
    const ext = path.extname(req.file.originalname);
    const newFileName = path.join('uploads', taskId + ext);
    fs.renameSync(filePath, newFileName);
    res.sendStatus(200);
});

app.use("/", authRoutes);
app.use("/", todoRoutes);



app.listen(5000, () => {
    console.log("Server is running on port 5000!");
});