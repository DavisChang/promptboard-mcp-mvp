# Promptboard Match Pairs MVP

This is a **minimal test project** that demonstrates the core idea of your MVP:

> Teacher prompt → structured `MatchPairsActivity` JSON → simplified Excalidraw scene JSON.

The project is written in **TypeScript** (Node.js), and is intentionally simple so you can:
- Understand the data model (`MatchPairsActivity`)
- See how a backend service can generate **interactive logic JSON**
- See how to convert that JSON into a **whiteboard scene** representation
- Use **MCP tools** for AI agents (Cursor/Claude integration)

## 📚 Quick Links

- **[DOCS_INDEX.md](./DOCS_INDEX.md)** - Complete Documentation Index
- **[MCP_TOOLS_REFERENCE.md](./MCP_TOOLS_REFERENCE.md)** - MCP Tools Reference
- **[MCP_LOGGING.md](./MCP_LOGGING.md)** - Logging Guide
- **[examples/](./examples/)** - Example Activities

---

## 1. Project structure

```text
promptboard-mcp-mvp/
  ├─ src/
  │   ├─ main.ts                # Simple HTTP server exposing two endpoints
  │   ├─ types.ts               # TypeScript interfaces (MatchPairsActivity, etc.)
  │   ├─ designer.ts            # Prompt-ish input → MatchPairsActivity JSON
  │   ├─ renderer.ts            # MatchPairsActivity → simplified Excalidraw scene
  │   ├─ mcp-server.ts          # MCP server for Cursor/Claude integration
  │   └─ schemas.ts             # JSON schemas for MCP tools
  ├─ examples/                  # Example activities (see examples/README.md)
  │   ├─ 01-g3-english-animals/
  │   ├─ 02-g3-math-addition/
  │   ├─ 03-g5-english-plants/
  │   └─ 04-g4-science-weather/
  ├─ package.json
  ├─ tsconfig.json
  ├─ mcp-activity.log           # MCP server activity log (auto-generated)
  ├─ .cursorrules               # AI agent rules for understanding MCP features
  ├─ DOCS_INDEX.md              # Documentation index
  ├─ MCP_SETUP.md               # MCP server setup guide
  ├─ MCP_TOOLS_REFERENCE.md     # Complete MCP tools reference
  ├─ MCP_LOGGING.md             # Logging guide
  └─ README.md
```

---

## 2. Install & run

### 2.1 Install dependencies

```bash
npm install
```

### 2.2 Run in dev mode (using ts-node)

```bash
npx ts-node src/main.ts
```

Server will listen on `http://localhost:3000`.

---

## 3. API endpoints

### 3.1 `POST /api/design-match-pairs`

**Purpose:**  
Convert a teacher-friendly JSON input (you can think of it as a structured prompt) into a `MatchPairsActivity` JSON with **interactive logic**.

**Request body example:**

```json
{
  "grade": "G3",
  "subject": "English",
  "topic": "clothes",
  "instructions": "Please connect the English words on the left to the correct Chinese words on the right.",
  "pairs": [
    { "left": "shirt", "right": "上衣" },
    { "left": "pants", "right": "褲子" },
    { "left": "hat", "right": "帽子" },
    { "left": "shoes", "right": "鞋子" }
  ]
}
```

**What the server does:**

- Generates:
  - `activityId`, `activityKey`, `eventPrefix`
  - For each pair:
    - `pairId` (e.g. `"pair_1"`)
    - `itemId` for left/right (e.g. `"L1"`, `"R1"`)
    - default `score` (1 point each)
  - A default layout (columns, rows, positions)

**Response example (shortened):**

```json
{
  "activityId": "act_8f3e3c99",
  "type": "match_pairs",
  "locale": "zh-TW",
  "grade": "G3",
  "subject": "English",
  "topic": "clothes",
  "instructions": "Please connect the English words on the left to the correct Chinese words on the right.",
  "pairs": [
    {
      "pairId": "pair_1",
      "score": 1,
      "left": { "itemId": "L1", "text": "shirt" },
      "right": { "itemId": "R1", "text": "上衣" }
    }
    // ...
  ],
  "layout": {
    "columns": 2,
    "rows": 4,
    "leftColumnX": 100,
    "rightColumnX": 500,
    "rowStartY": 100,
    "rowGap": 120
  },
  "tracking": {
    "activityKey": "eng_G3_clothes_match_pairs",
    "version": 1,
    "eventPrefix": "act_8f3e3c99_match_"
  }
}
```

> This JSON is the "Interactive Logic Layer":
> Later, on the Web / App side, you can use these IDs for: student response tracking, scoring, and version control.

---

### 3.2 `POST /api/render-excalidraw`

**Purpose:**  
Take a `MatchPairsActivity` JSON and convert it into a **simplified Excalidraw-like scene**.

**Input:**  
The full `MatchPairsActivity` JSON (e.g. from the previous endpoint).

**Output:**  
A JSON object representing an Excalidraw-style scene with:

- `elements`: rectangles + text elements for left/right items
- Each element contains `customData.csInteractive` which embeds:
  - `activityId`
  - `activityType`
  - `itemId`
  - `pairId`
  - `role` (`left` / `right`)
  - `eventKey`

Example (shortened):

```json
{
  "type": "excalidraw",
  "version": 1,
  "source": "promptboard-mvp",
  "elements": [
    {
      "id": "rect_L1",
      "type": "rectangle",
      "x": 100,
      "y": 100,
      "width": 180,
      "height": 60,
      "customData": {
        "csInteractive": {
          "activityId": "act_8f3e3c99",
          "activityType": "match_pairs",
          "itemId": "L1",
          "pairId": "pair_1",
          "role": "left",
          "eventKey": "act_8f3e3c99_match_pair_1"
        }
      }
    },
    {
      "id": "text_L1",
      "type": "text",
      "x": 110,
      "y": 120,
      "text": "shirt"
    }
  ]
}
```

> This layer is the "Whiteboard Visual Layer":
> - Your Web whiteboard can directly read this JSON to draw the boxes.
> - When students draw lines on the whiteboard, `customData.csInteractive` can be used to map to specific questions/options.

---

## 4. Technical Highlights

### 4.1 Types (`src/types.ts`)

This defines:

- `MatchPairsActivity`: The root object of the entire activity.
- `MatchPair` / `MatchItem`: Each matching pair and left/right options.
- `MatchPairsLayout`: Whiteboard layout suggestions.
- `TrackingMeta`: Tracking and version control information.
- `ExcalidrawElement` / `ExcalidrawScene`: Simplified Excalidraw structure.
- `CsInteractiveMeta`: Interactive information embedded in `customData`.

This is the **Core DSL** of the entire MVP. Future activity types (Multiple Choice, Sequencing) will also follow this pattern.

### 4.2 Designer (`src/designer.ts`)

This file is responsible for:

- Receiving a "prompt-like" input (`DesignMatchPairsInput`).
- Auto-completion:
  - activity id
  - pair id / item id
  - default score
  - layout & tracking meta

In a real product, you can:

- Connect the output of an LLM (e.g., Claude / GPT) here.
- Or let the LLM first organize natural language into `DesignMatchPairsInput`, then pass it to this pure function.

### 4.3 Renderer (`src/renderer.ts`)

This file is responsible for:

- Converting `MatchPairsActivity` → Excalidraw-style scene.
- Calculating coordinates for each item (simple grid layout).
- Adding `customData.csInteractive` to each rectangle element.

This is the key to "Separation of Concerns":

- **Semantics & Content**: In `MatchPairsActivity`.
- **Visual Layout & Details**: In `renderMatchPairsToScene`.

### 4.4 MCP Integration (Next Steps)

Although this project is currently an MVP, you can easily:

- Call directly within the MCP server:
  - `designMatchPairsActivity(input)`
  - `renderMatchPairsToScene(activity)`
- Create two MCP tools:
  - `design_match_pairs_activity`
  - `render_activity_to_excalidraw_scene`

The MCP server only needs to:
- Describe the `args` schema (can reuse `DesignMatchPairsInput` / `MatchPairsActivity`).
- Call these two pure functions in the tool implementation.

## 5. MCP Server for Cursor / Claude Integration

**✅ Implemented!** This project now includes a complete MCP Server, allowing Cursor or Claude Desktop AI to directly call tools to generate matching activities.

### 5.1 Quick Start

#### Installation (Completed)
The MCP SDK is already installed in the project:
```bash
npm install  # @modelcontextprotocol/sdk is included in dependencies
```

#### Configure Cursor

1. **Configuration File Automatically Set**
   - Location: `~/.cursor/mcp.json`
   - `promptboard-matchpairs` server is added to the configuration.
   - **Manual Configuration Example**:
     ```json
     {
       "mcpServers": {
         "promptboard-mcp-mvp": {
           "command": "node",
           "args": [
             "/Users/davis_chang/code/promptboard-mcp-mvp/node_modules/.bin/ts-node",
             "/Users/davis_chang/code/promptboard-mcp-mvp/src/mcp-server.ts"
           ],
           "env": {
             "NODE_ENV": "production"
           }
         }
       }
     }
     ```

2. **Restart Cursor**
   - Close all Cursor windows.
   - Reopen to load the MCP server.

3. **Start Using**
   ```
   Help me design a G3 English animal matching activity with 4 pairs, and generate an Excalidraw scene.
   ```

For detailed setup instructions, please refer to [MCP_SETUP.md](./MCP_SETUP.md).

### 5.2 Available MCP Tools

#### Tool 1: `design_match_pairs`

**Function**: Design a matching activity from teacher-friendly input.

**Input Format**:
```json
{
  "grade": "G3",
  "subject": "English",
  "topic": "animals",
  "instructions": "Please connect the English animal names on the left to the correct Chinese meanings on the right.",
  "pairs": [
    { "left": "dog", "right": "狗" },
    { "left": "cat", "right": "貓" }
  ]
}
```

**Output**: Complete `MatchPairsActivity` JSON, including:
- Auto-generated activityId
- pairId and itemId
- tracking metadata
- layout information

#### Tool 2: `render_excalidraw`

**Function**: Render the activity as an Excalidraw scene.

**Input**: `MatchPairsActivity` JSON (from tool 1).

**Output**: Complete Excalidraw Scene JSON, which can be:
- Pasted directly into Excalidraw.com (Cmd+V).
- Saved as an `.excalidraw` file.
- Includes all visual attributes (stroke, fill, roundness, etc.).
- Preserves `customData.csInteractive` for interaction tracking.

### 5.3 Usage Examples

#### Natural Language Generation in Cursor

```
User: "Make me a G3 math addition matching activity with 5 pairs."

AI Automatically Executes:
1. Generates pair content (2+3→5, 4+1→5...)
2. Calls design_match_pairs(...)
3. Calls render_excalidraw(...)
4. Returns Excalidraw JSON
```

#### Direct Call using Node.js (No MCP)

```typescript
import { designMatchPairsActivity } from './src/designer';
import { renderMatchPairsToScene } from './src/renderer';

const input = {
  grade: "G3",
  subject: "English",
  topic: "animals",
  pairs: [
    { left: "dog", right: "狗" },
    { left: "cat", right: "貓" }
  ]
};

// 1. Design Activity
const activity = designMatchPairsActivity(input);

// 2. Render Scene
const scene = renderMatchPairsToScene(activity);

// 3. Use scene JSON
console.log(JSON.stringify(scene, null, 2));
```

### 5.4 Manually Running MCP Server

If you want to manually test the MCP server:

```bash
npm run mcp
```

The server will start and listen for MCP protocol input (stdin/stdout).

### 5.5 Verifying Excalidraw Output

After generating the scene, there are two ways to verify:

**Method 1: Copy and Paste**
```bash
cat test_output_scene.json | pbcopy
```
Then go to https://excalidraw.com and press Cmd+V.

**Method 2: View JSON**
```bash
cat test_output_scene.json | jq .
```

---

## 6. Technical Architecture

### 6.1 Layered Design

```
Natural Language Input (Cursor AI)
      ↓
MCP Server (mcp-server.ts)
      ↓
  ┌───────────────┬────────────────┐
  │               │                │
Design Layer    Logic Layer      Visual Layer
designer.ts     types.ts         renderer.ts
  │               │                │
  └───────────────┴────────────────┘
              ↓
     Excalidraw Scene JSON
```

### 6.2 Core Files

| File | Function | Layer |
|------|----------|-------|
| `types.ts` | TypeScript Type Definitions | Data Model |
| `designer.ts` | Teaching Content → Structured JSON | Business Logic |
| `renderer.ts` | Structured JSON → Visual Scene | Presentation |
| `schemas.ts` | JSON Schema Definitions | MCP Integration |
| `mcp-server.ts` | MCP Protocol Implementation | MCP Integration |
| `main.ts` | HTTP API server | HTTP API |

### 6.3 Data Flow

```
Teacher Input
    ↓
DesignMatchPairsInput
    ↓ (designMatchPairsActivity)
MatchPairsActivity
    ↓ (renderMatchPairsToScene)
ExcalidrawScene
    ↓
Excalidraw.com / Your App
```

### 6.4 Extensibility Design

**Currently Supported**:
- ✅ Match Pairs

**Future Extensions**:
- Multiple Choice
- Fill in the Blank
- Sequencing
- Categorization

Each new activity type only needs:
1. Define new Activity interface in `types.ts`.
2. Add corresponding design function in `designer.ts`.
3. Add corresponding render logic in `renderer.ts`.
4. Register new tool in `mcp-server.ts`.

---

## 7. Development Guide

### 7.1 Adding a New Activity Type

1. **Define Types** (`types.ts`)
   ```typescript
   export interface MultipleChoiceActivity {
     activityId: string;
     type: "multiple_choice";
     question: string;
     options: string[];
     correctAnswer: number;
     // ...
   }
   ```

2. **Implement Design Logic** (`designer.ts`)
   ```typescript
   export function designMultipleChoice(input: any): MultipleChoiceActivity {
     // ...
   }
   ```

3. **Implement Render Logic** (`renderer.ts`)
   ```typescript
   export function renderMultipleChoice(activity: MultipleChoiceActivity): ExcalidrawScene {
     // ...
   }
   ```

4. **Register MCP Tool** (`mcp-server.ts`)
   ```typescript
   server.setRequestHandler(ListToolsRequestSchema, async () => {
     return {
       tools: [
         // ... existing tools
         {
           name: "design_multiple_choice",
           description: "...",
           inputSchema: MultipleChoiceInputSchema,
         }
       ]
     };
   });
   ```

### 7.2 Custom Visual Styles

Modify default values in `renderer.ts`:

```typescript
// Colors
strokeColor: "#1e1e1e"     // Change to your theme color
backgroundColor: "transparent"

// Stroke and Style
strokeWidth: 2             // Line width
roughness: 1               // Hand-drawn effect (0-2)
fillStyle: "solid"         // solid / hachure / cross-hatch

// Layout
const boxWidth = 200;      // Box width
const boxHeight = 60;      // Box height
leftColumnX: 100,          // Left column position
rightColumnX: 500,         // Right column position
rowGap: 120                // Row gap
```

---

## 8. FAQ

### Q1: Cursor doesn't see MCP tools?

**A**: Check the following steps:
1. Check if `~/.cursor/mcp.json` contains `promptboard-matchpairs` configuration.
2. Confirm the project path (`cwd`) is correct.
3. **Restart Cursor** (Required!).
4. Check Cursor Developer Console for errors.

### Q2: How to debug MCP Server?

**A**:
```bash
# Manually start server and view errors
npm run mcp

# View stderr output (MCP uses stdout for communication)
```

### Q3: Generated Excalidraw JSON cannot be imported?

**A**: Confirm JSON format is correct:
```bash
cat output.json | jq .  # Verify JSON format
```

If the format is correct but still cannot be imported, it might be an Excalidraw version issue. The generated format is compatible with Excalidraw 2024+ versions.

### Q4: How to use in Claude Desktop?

**A**: Configuration is similar to Cursor, but the file location is different:
- macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`

Configuration format:
```json
{
  "mcpServers": {
    "promptboard-matchpairs": {
      "command": "npm",
      "args": ["run", "mcp"],
      "cwd": "/path/to/promptboard-mcp-mvp"
    }
  }
}
```

---

## 9. License & Contribution

This is an MVP test project, welcome to:
- Fork and extend features
- Submit Issues to report problems
- Submit PRs to contribute code

Suggested extension directions:
- [ ] Support more activity types
- [ ] Add automatic difficulty adjustment
- [ ] Support image and audio content
- [ ] Multi-language support
- [ ] Auto-generate teaching content (Integrate LLM)