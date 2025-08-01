const fs = require('fs');
const path = require('path');
const sendEmail = require('../utils/mailer');

// Define the path for tasks and users data files
const tasksFilePath = path.join(__dirname, "../tasks.json");
const signupFilePath = path.join(__dirname, "../signup.json");

//function to read tasks file
const readTasksFile = () => {
    try {
        const data = fs.readFileSync(tasksFilePath, "utf-8");
        return JSON.parse(data || "{}");
    } catch (err) {
        return {};
    }
}

// Function to write tasks to the file
const writeTasksFile = (data) => {
    fs.writeFileSync(tasksFilePath, JSON.stringify(data, null, 2));
}


//function to write in tasks file
const writeSignupFile = (data) => {
    fs.writeFileSync(signupFilePath, JSON.stringify(data, null, 2));
}
const readSignupFile = () => {
    try {
        const data = fs.readFileSync(signupFilePath, "utf-8");
        return JSON.parse(data || "[]");
    } catch (err) {
        return [];
    }
}

// Handler for user signup
const handleSignUp = async(req, res) => {
    const { email, password, name } = req.body;
    let users = readSignupFile();

    // Check if the email already exists
    const exists = users.find(user => user.email === email);
    if (exists) {
        return res.status(400).json({ message: "Email already exists" });
    }

    // Add the new user to the list
    users.push({ email, password, name });
    writeSignupFile(users);

    return res.status(200).json({ message: "Signup Successful!" });

    try {
        await sendEmail(email);
        console.log("Confirmation email sent successfully!");
    } catch (err) {
        console.error("Failed to send confirmation email:", err);
    }
};

// Handler for user sign-in
const handleSignIn = (req, res) => {
    const { email, password } = req.body;
    const users = readSignupFile();

    // Validate user credentials
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        req.session.email = user.email;
        req.session.name = user.name;
        console.log("Signed in user:", user.name);
        return res.status(200).json({
            message: "Signin Successful!",
            email: user.email,
            name: user.name

        });
    } else {
        return res.status(401).json({ message: "Invalid email or password" });
    }
};


// Handler to get tasks for a user
const handleGetTasks = (req, res) => {
    const { email } = req.body;
    const taskData = readTasksFile();
    const userTasks = taskData[email] || [];
    res.status(200).json(userTasks);
};

// Handler to save tasks for a user  
const handleSaveTasks = (req, res) => {
    const { email, tasks } = req.body;
    const allTasks = readTasksFile();
    allTasks[email] = tasks;
    writeTasksFile(allTasks);
    res.status(200).json({ message: "Tasks saved successfully" });
};

// Handler to toggle task completion
const handleToggleTask = (req, res) => {
    const { email, id } = req.body;
    const tasks = readTasksFile();

    if (tasks[email]) {
        const task = tasks[email].find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            writeTasksFile(tasks);
            return res.status(200).json({ message: "Task toggled successfully" });
        }
    }
    return res.status(400).json({ message: "Task not found" });
};

const handleEditTask = (req, res) => {
    const { email, id, newText } = req.body;
    const tasks = readTasksFile();

    if (tasks[email]) {
        const task = tasks[email].find(t => t.id === id);
        if (task) {
            task.text = newText;
            writeTasksFile(tasks);
        }
    }

    res.status(200).json({ message: "Task updated" });
};

// --- Handler for deleting a task ---
const handleDeleteTask = (req, res) => {
    const { email, id } = req.body;
    const tasks = readTasksFile();

    if (tasks[email]) {
        tasks[email] = tasks[email].filter(t => t.id !== id);
        writeTasksFile(tasks);
    }

    res.status(200).json({ message: "Task deleted" });
};

//Export all the handlers
module.exports = {
    handleSignUp,
    handleSignIn,
    handleGetTasks,
    handleSaveTasks,
    handleToggleTask,
    handleEditTask,
    handleDeleteTask
};