# Contributing Guide

Thank you for considering contributing to the Promptboard MCP MVP!

## 🚀 Development Workflow

### 1. Setup Development Environment

```bash
# Clone repository
git clone <repository-url>
cd promptboard-mcp-mvp

# Install dependencies
npm install

# Start HTTP API server
npm run dev

# Start MCP server (in another terminal)
npm run mcp
```

### 2. Project Structure

-   `src/designer.ts` - Activity design logic
-   `src/renderer.ts` - Excalidraw rendering logic
-   `src/mcp-server.ts` - MCP server implementation
-   `src/main.ts` - HTTP API server

### 3. Adding New Features

#### Adding a New Activity Type

1.  Define the new data structure in `src/types.ts`.
2.  Add design logic in `src/designer.ts`.
3.  Add rendering logic in `src/renderer.ts`.
4.  Register the new MCP tool in `src/mcp-server.ts`.

#### Adding a New Example

1.  Create a new directory in `examples/`.
2.  Generate the activity using MCP tools or HTTP API.
3.  Create a `README.md` to explain the example.

### 4. Testing

```bash
# Test HTTP API
curl -X POST http://localhost:3000/api/design-match-pairs \
  -H "Content-Type: application/json" \
  -d '{"grade":"G3","subject":"English","topic":"Test","pairs":[...]}'

# Test MCP server (in Cursor)
Use MCP tools directly in Cursor's chat.
```

### 5. Documentation

-   Update relevant MD documents.
-   Update `DOCS_INDEX.md` if adding new features.
-   Ensure code has appropriate comments.

## 📝 Code Standards

-   Use TypeScript.
-   Follow existing code style.
-   Add appropriate type definitions.
-   Add logging for new features.

## 🐛 Reporting Issues

Please report issues in GitHub Issues, including:
-   Issue description
-   Steps to reproduce
-   Expected behavior
-   Actual behavior
-   Environment info (OS, Node.js version, etc.)

## 💡 Feature Suggestions

New feature suggestions are welcome! Please describe in Issues:
-   Feature description
-   Use case
-   Possible implementation

## 📋 Pull Request Process

1.  Fork the project.
2.  Create a feature branch (`git checkout -b feature/amazing-feature`).
3.  Commit changes (`git commit -m 'Add amazing feature'`).
4.  Push to branch (`git push origin feature/amazing-feature`).
5.  Open a Pull Request.

## 📄 License

Contributed code will be licensed under the same license as the project.

---

Thank you for your contribution! 🎉
