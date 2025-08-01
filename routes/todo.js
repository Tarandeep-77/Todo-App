const { Router } = require("express");
const router = Router();
const controllers = require("../controllers/auth");
const path = require("path")
const isAuthenticated = require("../middleware/auth");
const express = require('express');
const multer = require('multer');

router.get("/todo", isAuthenticated, (req, res) => {
    console.log("Session name:", req.session.name);
    // res.sendFile(path.join(__dirname, "../views/todo.html"));

    res.render("todo");
});

router.get("/multerDemo", (req, res) => {
    res.sendFile(path.join(__dirname, "../views/multerDemo.html"));
})

// router.post("/submit-form-data", (req, res) => {
//     try {
//         const textValue = req.body.textValue;
//         const file = req.body.uploading;
//         const file2 = req.file.filename;
//         console.log(file, file2);
//     } catch (err) {
//         console.error(err);
//     }
// })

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

router.use(express.urlencoded({ extended: true }));


router.post("/todo", upload.single("uploading"), (req, res) => {
    const { val } = req.body;
    const imageFile = req.file;

    if (!imageFile) {
        return res.status(404).json({ err: "Image not found" });
    }

    console.log(val);
    console.log(imageFile);

    res.send("Form submitted successfully");
})


router.post("/getTasks", controllers.handleGetTasks);
router.post("/saveTasks", controllers.handleSaveTasks);
router.patch("/toggleTasks", controllers.handleToggleTask);
router.put("/editTasks", controllers.handleEditTask);
router.delete("/deleteTasks", controllers.handleDeleteTask);


module.exports = router;