API Documentation

A REST API built with Node.js and Express to manage a to-do list. Data is kept in memory.

1. Run it locally

In the backend folder:

npm install
npm start or nodemon server.js or npm run dev (need nodemon installed)

Server runs: http://localhost:3000

2. Task looks like
Field Type Who sets it Meaning
id string (UUID) server	unique name tag of the task
title string you, required short name
description	string	you, required details
completed boolean you, optional (default false)	is it done?
createdAt date string server when it was made
updatedAt date string server when it last changed

Show JSON data

3. Endpoints
GET	/tasks list all tasks 200
GET	/tasks/:id get one task	200
POST /tasks	create a task 201
PUT	/tasks/:id update a task 200
DELETE /tasks/:id delete a task	204

Test with Postman:

GET /tasks

Postman: method GET, URL http://localhost:3000/tasks, no body.

json
{ "data": [] }

POST /tasks

Postman: method POST, URL http://localhost:3000/tasks, Body > raw > JSON:

json
{"title":"Buy milk","description":"2 litres"}

201 Created

json
{
  "data": {
    "id": "8860b7ee-ae6b-4596-b556-54ff3a0ed956",
    "title": "Buy milk",
    "description": "2 litres",
    "completed": false,
    "createdAt": "2026-12-29T20:25:52.421Z",
    "updatedAt": "2026-12-29T20:25:52.421Z"
  }
}

Missing data, for example {"title":""}, gives 400 Bad Request:

json
{ "error": { "message": "Invalid task", "details": ["title must be a non empty string", "description must be a non empty string"] } }
GET /tasks/:id

Postman: method GET, URL http://localhost:3000/tasks/{id}, no body.

200 OK returns { "data": { ...task } }. An unknown id gives 404:

json
{ "error": { "message": "Task not found" } }
PUT /tasks/:id

title and description are both required. If completed is left out, its old value is kept. Postman: method PUT, URL http://localhost:3000/tasks/{id}, Body > raw > JSON:

json
{"title":"Buy milk","description":"3 litres","completed":true}

200 OK returns the updated task, with a new updatedAt.

Errors: 400 for invalid data, 404 with message Current Task not found for an unknown id.

DELETE /tasks/:id

Postman: method DELETE, URL http://localhost:3000/tasks/{id}, no body.

204 No Content (empty body). Deleting it again gives 404.


4. Status codes
Code	Meaning
200	request worked
201	something new was created
204	worked, nothing to send back
400	your data is wrong or the JSON is broken
404	task or route not found
500	unexpected server problem