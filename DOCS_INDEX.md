# Promptboard MCP MVP - Documentation Index

## 📚 Documentation Guide

### Core Documentation

#### 1. [README.md](./README.md)
**Project Overview**
- Project introduction and architecture
- Quick start guide
- API endpoint details
- Technical highlights
- Full feature documentation

#### 2. [MCP_SETUP.md](./MCP_SETUP.md)
**MCP Server Setup Guide**
- Cursor MCP configuration
- How to use MCP tools
- Complete workflow examples
- Troubleshooting

#### 3. [MCP_TOOLS_REFERENCE.md](./MCP_TOOLS_REFERENCE.md)
**MCP Tools Reference**
- `design_match_pairs` details
- `render_excalidraw` details
- Input/Output format specifications
- Workflow examples
- Content generation tips
- FAQ

#### 4. [MCP_LOGGING.md](./MCP_LOGGING.md)
**MCP Server Logging Guide**
- Logging features explanation
- Log format details
- How to view logs (Cursor and File)
- Log analysis methods
- Troubleshooting tips

---

### Example Documentation

#### 5. [examples/README.md](./examples/README.md)
**Examples Overview**
- List of all examples
- How to use examples
- How to create new examples
- Example comparison table

#### 6. Individual Example READMEs
- [examples/01-g3-english-animals/README.md](./examples/01-g3-english-animals/README.md) - G3 English Animals
- [examples/02-g3-math-addition/README.md](./examples/02-g3-math-addition/README.md) - G3 Math Addition
- [examples/03-g5-english-plants/README.md](./examples/03-g5-english-plants/README.md) - G5 English Plants
- [examples/04-g4-science-weather/README.md](./examples/04-g4-science-weather/README.md) - G4 Science Weather

---

### Developer Documentation

#### 7. [.cursorrules](./.cursorrules)
**AI Agent Rules**
- MCP Server feature description
- Tool usage rules
- Common request handling
- Design principles

---

## 🎯 Quick Find

### I want to...

**Start using the project**
→ Read the "Quick Start" section in [README.md](./README.md)

**Configure Cursor MCP**
→ Read [MCP_SETUP.md](./MCP_SETUP.md)

**Learn MCP Tools usage**
→ Read [MCP_TOOLS_REFERENCE.md](./MCP_TOOLS_REFERENCE.md)

**View MCP Server Logs**
→ Read [MCP_LOGGING.md](./MCP_LOGGING.md)

**View Examples**
→ Browse the [examples/](./examples/) directory

**Understand Data Structures**
→ Read the "Technical Highlights" section in [README.md](./README.md)

**Troubleshoot**
→ Check the "FAQ" or "Troubleshooting" sections in respective documents

---

## 📋 Documentation Structure

```
promptboard-mcp-mvp/
├── README.md                          # Project Overview
├── MCP_SETUP.md                       # MCP Setup Guide
├── MCP_TOOLS_REFERENCE.md             # MCP Tools Reference
├── MCP_LOGGING.md                     # Logging Guide
├── .cursorrules                       # AI Agent Rules
├── examples/
│   ├── README.md                      # Examples Overview
│   ├── 01-g3-english-animals/
│   │   └── README.md                  # Animals Example
│   ├── 02-g3-math-addition/
│   │   └── README.md                  # Addition Example
│   ├── 03-g5-english-plants/
│   │   └── README.md                  # Plants Example
│   └── 04-g4-science-weather/
│       └── README.md                  # Weather Example
└── src/
    ├── mcp-server.ts                  # MCP Server Implementation
    ├── designer.ts                    # Activity Designer
    ├── renderer.ts                    # Excalidraw Renderer
    └── ...
```

---

## 🔗 Useful Links

- [MCP Protocol Documentation](https://modelcontextprotocol.io/)
- [Excalidraw](https://excalidraw.com)
- [TypeScript Documentation](https://www.typescriptlang.org/)

---

## 📝 Update Log

- **2024-11-24**: Added file logging feature
- **2024-11-24**: Completed MCP Server development and testing
- **2024-11-24**: Created 4 example activities
- **2024-11-24**: Refined documentation system

---

**Recommended Reading Order**:
1. README.md (Understand the project)
2. MCP_SETUP.md (Setup environment)
3. MCP_TOOLS_REFERENCE.md (Learn usage)
4. examples/README.md (View examples)
5. MCP_LOGGING.md (Debug and monitor)
