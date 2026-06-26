CodeCraftHub README
CodeCraftHub is a lightweight Node.js + Express REST API for tracking learning courses. Data is stored in a simple JSON file (courses.json) to keep things beginner-friendly and avoid a database.

Project: codecrafthub
Language: JavaScript (Node.js)
Storage: JSON file (courses.json)
Server port: 5000
Endpoints are organized under /api/courses
Features
Create, read, update, and delete (CRUD) courses
Auto-generated numeric ids starting from 1
Validation for required fields and allowed status values
target_date must be in YYYY-MM-DD format
created_at timestamp is automatically recorded when a course is created
Storage in a local JSON file (courses.json). The file is created automatically if it doesn’t exist
No authentication or user management (educational REST API basics)
Data model (course)
Each course stored in courses.json has the following fields:

id: number (auto-generated, starting from 1)
name: string (required)
description: string (required)
target_date: string (YYYY-MM-DD) (required)
status: string (required, one of "Not Started", "In Progress", "Completed")
created_at: string (ISO timestamp, auto-generated)
Example: { "id": 1, "name": "Learn Node.js", "description": "Understand basics of Node.js and Express", "target_date": "2026-12-31", "status": "Not Started", "created_at": "2026-06-26T12:34:56.789Z" }

Installation
Prerequisites:

Node.js installed (https://nodejs.org)
Steps:

Clone or download the project
Install dependencies
npm install
Start the server
npm start
The server will run on http://localhost:5000
Notes:

The app will automatically create courses.json in the project root if it doesn’t exist.
How to run the application
Start the server:

npm start
You should see a message like: CodeCraftHub API is running on http://localhost:5000
Basic health checks and usage can be done with curl, Postman, or any HTTP client.

API endpoint documentation
Base path: /api/courses

Create a new course
POST /api/courses
Request body (JSON): { "name": "Learn Node.js", "description": "Understand basics of Node.js and Express", "target_date": "YYYY-MM-DD", "status": "Not Started" // one of: Not Started, In Progress, Completed }
Responses:
201 Created: returns the created course object (including id and created_at)
400 Bad Request: missing fields or invalid status/date
500 Internal Server Error: read/write data error
Get all courses
GET /api/courses
Response (200 OK): an array of course objects
Get a specific course by id
GET /api/courses/{id}
Example: GET /api/courses/1
Responses:
200 OK: the course object
404 Not Found: if course with given id doesn’t exist
400 Bad Request: invalid id (non-numeric)
Update a course (full update)
PUT /api/courses
Request body (JSON) - all fields required, including id: { "id": 1, "name": "Learn Node.js", "description": "Updated description", "target_date": "YYYY-MM-DD", "status": "In Progress" // one of: Not Started, In Progress, Completed }
Responses:
200 OK: the updated course object
400 Bad Request: missing fields, invalid status/date
404 Not Found: if course with given id doesn’t exist
500 Internal Server Error: read/write data error
Delete a course
DELETE /api/courses
Request body (JSON): { "id": 1 }
Responses:
204 No Content: on successful deletion
400 Bad Request: missing id
404 Not Found: if course with given id doesn’t exist
500 Internal Server Error: read/write data error
Notes:

IDs are numeric and auto-incremented starting from 1.
target_date must be a valid date in YYYY-MM-DD format.
Status must be one of: "Not Started", "In Progress", "Completed".
Troubleshooting
Server not starting on port 5000

Ensure no other process is using port 5000.
Check Node.js is installed and you started the server with npm start.
File read/write errors

Ensure the project folder is writable.
The app will create courses.json automatically if it doesn’t exist.
Validation errors (400)

Double-check required fields: name, description, target_date, status (for POST) or id (for PUT/DELETE).
Ensure target_date is in YYYY-MM-DD format.
Ensure status is one of the allowed values.
Course not found (404)

Verify the id you’re requesting exists in courses.json.
IDs are numeric.
Unexpected server errors (500)

These indicate file system errors or unexpected exceptions. Check server logs for details.
If you’d like, I can add examples of using curl commands directly in this README or expand the API with additional features (e.g., partial updates via PATCH, search/filter endpoints).