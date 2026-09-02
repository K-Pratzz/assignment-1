# Smart Utility Toolkit

A collection of mini backend utilities built with **Node.js core modules only**
(`process`, `http`, `fs`, `crypto`) — no external packages or frameworks.

## Project Structure

```
smart-utility-toolkit/
├── calculator.js        # CLI calculator (process.argv)
├── app.js                # Demonstrates custom module reuse
├── server.js             # HTTP server with routing (http)
├── fileManager.js        # File CRUD operations (fs)
├── dice.js               # Secure random dice generator (crypto)
├── test.txt               # Sample file used by fileManager.js
├── modules/
│   ├── isEven.js          # Custom module: checks even/odd
│   └── logger.js          # Custom module: timestamped logging
└── README.md
```

## 1. CLI Calculator

Performs add, sub, mul, div using command-line arguments.

```bash
node calculator.js add 10 5
# Result: 15

node calculator.js div 10 0
# Error: Cannot divide by zero

node calculator.js pow 10 5
# Error: Invalid operation "pow". Use add, sub, mul, or div.
```

## 2. Custom Modules & Reusability

`modules/isEven.js` exports a function via `module.exports`.
`modules/logger.js` exports a timestamped logger.

`app.js` imports both with `require()` and uses them together.

```bash
node app.js
```

## 3. HTTP Server

A basic server built with the `http` module, with routing.

```bash
node server.js
# Server is running at http://localhost:3000/
```

| Route         | Response             |
|---------------|-----------------------|
| `/`           | Welcome to Node Server |
| `/about`      | About Page            |
| `/contact`    | Contact Page          |
| anything else | 404 Error: Page Not Found |

Test in a browser or with:
```bash
curl http://localhost:3000/about
```

## 4. File Manager (fs module)

Demonstrates Create → Read → Update → Delete on `test.txt`, in sequence,
using the async fs methods (`writeFile`, `readFile`, `appendFile`, `unlink`).

```bash
node fileManager.js
```

Sample output:
```
Creating File...
File Created
Reading File
Hello Node.js
File Updated
Hello Node.js
Learning FS Module
File Deleted
```

## 5. Dice Generator (crypto module)

Uses `crypto.randomInt()` for cryptographically secure randomness (1–6).

```bash
node dice.js        # single roll
node dice.js 5      # roll 5 times
```

## Notes

- No external npm packages, Express, or database used — only Node core modules.
- Errors (bad CLI input, divide by zero, missing files) are handled gracefully.
- `logger.js` timestamps every log line (bonus challenge).
