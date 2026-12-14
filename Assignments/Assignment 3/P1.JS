// Q1

/*
The Event Loop is the mechanism that allows Node.js to perform non-blocking I/O operations even though JavaScript runs on a single thread. It continuously checks whether the call stack is empty, and if it is, it takes the next completed callback from the queue and pushes it onto the stack to be executed.
It works in phases: timers (setTimeout, setInterval) → pending callbacks → idle/prepare → poll (new I/O events) → check (setImmediate) → close callbacks. Between phases, process.nextTick and Promise callbacks (microtasks) are processed.
*/

// Q2

/*
Libuv is a C library that gives Node.js its event loop, its thread pool, and a cross-platform abstraction over the operating system's asynchronous I/O (epoll on Linux, kqueue on macOS, IOCP on Windows).
It handles file system operations, networking, DNS, timers, and child processes. When you call an async API like fs.readFile, Node.js passes the task to libuv, libuv performs it in the background, and it notifies the event loop when the result is ready. */

// Q3

/*
The JavaScript code calls an async API (e.g. fs.readFile).
Node.js passes the task to libuv through its C++ bindings.
Libuv either uses the OS's native async mechanism (e.g. network sockets) or offloads the work to its thread pool (e.g. file system, crypto, DNS lookup).
The main thread continues executing other code without waiting.
When the task finishes, its callback is placed in the appropriate queue.
The event loop moves the callback to the call stack once the stack is empty, and it gets executed.*/

// Q4

/*
Call Stack: a LIFO (Last In, First Out) structure where function calls are executed one at a time. Synchronous code runs here.
Event Queue (Callback Queue): a FIFO (First In, First Out) queue that holds callbacks of completed async operations waiting to be executed.
Event Loop: the process that monitors both. When the call stack is empty, it moves the next callback from the queue onto the stack. */

// Q5 

/*
The thread pool is a set of worker threads managed by libuv that run expensive or blocking tasks away from the main thread, such as file system operations, crypto functions (e.g. pbkdf2, scrypt), zlib compression, and dns.lookup.
The default size is 4 threads, and the maximum is 1024. It can be changed using the UV_THREADPOOL_SIZE environment variable */ 

// Q6
/*
Blocking (synchronous): the main thread is stuck until the operation finishes, so no other code can run in the meantime (e.g. fs.readFileSync, heavy loops). This delays all other requests.
Non-blocking (asynchronous): the operation is delegated to libuv or the OS, and the main thread continues immediately. When it finishes, its callback or Promise is queued and executed by the event loop (e.g. fs.readFile, setTimeout) */
