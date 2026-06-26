const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;

// Middleware to parse incoming JSON requests
app.use(express.json());

// Define the path for our JSON "database"
const dataFilePath = path.join(__dirname, 'courses.json');

// Valid status options for strict validation
const VALID_STATUSES = ["Not Started", "In Progress", "Completed"];

// --- INITIALIZATION ---
// Check if the JSON file exists when the server starts. If not, create it with an empty array.
if (!fs.existsSync(dataFilePath)) {
    try {
        fs.writeFileSync(dataFilePath, JSON.stringify([]));
        console.log('Created new courses.json file.');
    } catch (error) {
        console.error('Failed to create courses.json:', error);
    }
}

// --- HELPER FUNCTIONS ---

// Helper function to read data from the JSON file
function readData() {
    try {
        const data = fs.readFileSync(dataFilePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        throw new Error('Error reading from database file.');
    }
}

// Helper function to write data to the JSON file
function writeData(data) {
    try {
        fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2), 'utf8');
    } catch (error) {
        throw new Error('Error writing to database file.');
    }
}

// Helper function to validate course data
function validateCourseData(data) {
    const { name, description, target_date, status } = data;
    const errors = [];

    if (!name) errors.push('Name is required.');
    if (!description) errors.push('Description is required.');
    
    // Basic format check for YYYY-MM-DD
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!target_date || !dateRegex.test(target_date)) {
        errors.push('Target date is required and must be in YYYY-MM-DD format.');
    }

    if (!status || !VALID_STATUSES.includes(status)) {
        errors.push(`Status is required and must be one of: ${VALID_STATUSES.join(', ')}`);
    }

    return errors;
}

// --- API ENDPOINTS ---

// 1. GET /api/courses - Retrieve all courses
app.get('/api/courses', (req, res) => {
    try {
        const courses = readData();
        res.status(200).json(courses);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 2. GET /api/courses/:id - Retrieve a specific course by ID
app.get('/api/courses/:id', (req, res) => {
    try {
        const courses = readData();
        // Convert the string ID from the URL into a number
        const courseId = parseInt(req.params.id, 10);
        
        const course = courses.find(c => c.id === courseId);

        if (!course) {
            return res.status(404).json({ error: 'Course not found.' });
        }

        res.status(200).json(course);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 3. POST /api/courses - Add a new course
app.post('/api/courses', (req, res) => {
    try {
        // Validate incoming data
        const validationErrors = validateCourseData(req.body);
        if (validationErrors.length > 0) {
            return res.status(400).json({ errors: validationErrors });
        }

        const courses = readData();

        // Auto-generate ID (start at 1 if array is empty, otherwise max ID + 1)
        const newId = courses.length > 0 ? Math.max(...courses.map(c => c.id)) + 1 : 1;

        // Construct the new course object
        const newCourse = {
            id: newId,
            name: req.body.name,
            description: req.body.description,
            target_date: req.body.target_date,
            status: req.body.status,
            created_at: new Date().toISOString()
        };

        courses.push(newCourse);
        writeData(courses);

        res.status(201).json(newCourse);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 4. PUT /api/courses/:id - Update an existing course
app.put('/api/courses/:id', (req, res) => {
    try {
        // Validate incoming data
        const validationErrors = validateCourseData(req.body);
        if (validationErrors.length > 0) {
            return res.status(400).json({ errors: validationErrors });
        }

        const courses = readData();
        const courseId = parseInt(req.params.id, 10);
        const courseIndex = courses.findIndex(c => c.id === courseId);

        // Check if course exists
        if (courseIndex === -1) {
            return res.status(404).json({ error: 'Course not found.' });
        }

        // Update the course while preserving the original ID and created_at timestamp
        const updatedCourse = {
            ...courses[courseIndex], // Spread existing properties
            name: req.body.name,
            description: req.body.description,
            target_date: req.body.target_date,
            status: req.body.status
        };

        courses[courseIndex] = updatedCourse;
        writeData(courses);

        res.status(200).json(updatedCourse);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 5. DELETE /api/courses/:id - Delete a course
app.delete('/api/courses/:id', (req, res) => {
    try {
        const courses = readData();
        const courseId = parseInt(req.params.id, 10);
        const courseIndex = courses.findIndex(c => c.id === courseId);

        if (courseIndex === -1) {
            return res.status(404).json({ error: 'Course not found.' });
        }

        // Remove the item at the specific index
        courses.splice(courseIndex, 1);
        writeData(courses);

        res.status(200).json({ message: 'Course deleted successfully.' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// --- START SERVER ---
app.listen(PORT, () => {
    console.log(`CodeCraftHub server is running on http://localhost:${PORT}`);
});