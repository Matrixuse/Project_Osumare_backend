Report: API Tasks

1. Approach: think of a restaurant

Each part of the code has one job.

Part	File	Restaurant role	Real job
Server	server.js	opening the doors	starts listening on port 3000
App	app.js	the manager	sets up CORS, body reading, routes, errors
Routes	taskRoutes.js	the menu	matches method and URL to a function
Controller	taskController.js	the waiter	reads the request, sends the response
Validator	taskValidator.js	the order checker	rejects bad data
Service	taskService.js	the kitchen counter	passes work to the store
Store	taskStore.js	the storeroom	keeps the tasks

Why split it? A change in one place does not disturb the others. For example, to add a database later, we mainly change the store (and make calls async).

The app, service and store are made by functions (createApp, createTaskService, createTaskStore). We can pass in a different one, which makes testing easier.

3. Journey of a request (POST /tasks)
express.json() turns the JSON text into a JavaScript object.
The route sends it to the create function in the controller.
The validator checks it.
If wrong, next(error) sends it to the error handler, which replies 400.
If right, the store creates the task and the controller replies 201.
4. Algorithm and data structure choices
A Map for storage
A Map is like a locker room: each key (id) opens one locker.
Action	Map	Array
find by id	O(1) on average	O(n), check one by one
update	O(1) on average	O(n)
delete	O(1) on average	O(n)
list all	O(n)	O(n)

UUID for ids: randomUUID() gives a long random id. A counter based on array length can repeat an id after a delete. A UUID practically never repeats.

Returning copies:
The store returns { ...task }, a photocopy, so other code cannot change the stored task by accident. This is a shallow copy, which is enough because every field is a simple value.

Validation:
The validator collects all errors in a list instead of stopping at the first, so the user can fix everything at once. It checks the type, then uses trim() so that only spaces do not count as text.

PUT behaviour:
The task is first looked up (404 if missing), then validated. title and description must be sent. A missing completed keeps the old value. The spread { ...task, ...fields } lays the new values on top of the old ones.

5. Error handling

All errors go to one middleware, errorHandle. Every error has the same shape. For a 500 error the user sees only "Internal server error", while the details are logged on the server. Unknown URLs are caught by notFound.

6. Limitations:
Data is lost when the server restarts as it is in memory.
The port is fixed at 3000. The CORS address comes from the BASE_URL environment variable.
