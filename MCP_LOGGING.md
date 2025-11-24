# MCP Server Logging Guide 📝

## ✅ Overview

Your MCP server now supports **dual logging**:
1.  **stderr**: Captured by Cursor/Claude for debugging connection issues.
2.  **File Log**: Written to a local file for easy monitoring and persistent history.

## 📁 Log File Location

```
/Users/davis_chang/code/promptboard-mcp-mvp/mcp-activity.log
```

## 🎯 How to View Logs

### Method 1: Real-time Monitoring (Recommended)

Open a terminal and run:

```bash
cd /Users/davis_chang/code/promptboard-mcp-mvp
tail -f mcp-activity.log
```

Now, when you use MCP tools in Cursor, you will see log updates **immediately**!

### Method 2: View Full History

```bash
# View all logs
cat mcp-activity.log

# View the last 20 lines
tail -n 20 mcp-activity.log

# View the first 20 lines
head -n 20 mcp-activity.log
```

### Method 3: Search for Specific Content

```bash
# Filter by tool calls
grep "Tool called" mcp-activity.log

# Filter by created activities
grep "Activity created" mcp-activity.log

# Filter by errors
grep "❌" mcp-activity.log

# Filter by specific topic
grep "Topic=Fruits" mcp-activity.log
```

### Method 4: View in VS Code/Cursor

```bash
# Open directly in Cursor
code mcp-activity.log
# or
cursor mcp-activity.log
```

## 📊 Log Format

### Startup Log
```
2025-11-24T02:10:00.000Z ============================================================
2025-11-24T02:10:00.001Z 🚀 Promptboard Match Pairs MCP Server
2025-11-24T02:10:00.002Z 📡 Protocol: MCP (Model Context Protocol)
2025-11-24T02:10:00.003Z 🔌 Transport: stdio
2025-11-24T02:10:00.004Z ⏰ Started at: 2025-11-24T02:10:00.000Z
2025-11-24T02:10:00.005Z 📁 Log file: /Users/davis_chang/code/promptboard-mcp-mvp/mcp-activity.log
2025-11-24T02:10:00.006Z ============================================================
2025-11-24T02:10:00.007Z ✅ Server ready and waiting for requests...
```

### Tool Call Log
```
2025-11-24T02:10:30.123Z 
2025-11-24T02:10:30.123Z [MCP] 🔧 Tool called: design_match_pairs
2025-11-24T02:10:30.124Z [MCP] ⏰ Time: 2025-11-24T02:10:30.123Z
2025-11-24T02:10:30.125Z [MCP] 📝 Input: Grade=G3, Subject=English, Topic=Fruits, Pairs=4
2025-11-24T02:10:30.130Z [MCP] ✅ Activity created: act_abc12345
2025-11-24T02:10:30.131Z [MCP] 📊 Pairs: 4, Layout: 2x4
```

## 🔍 Useful Query Commands

### Count Usage
```bash
# Count total tool calls
grep "Tool called:" mcp-activity.log | wc -l

# Count design_match_pairs calls
grep "Tool called: design_match_pairs" mcp-activity.log | wc -l

# Count render_excalidraw calls
grep "Tool called: render_excalidraw" mcp-activity.log | wc -l
```

### View All Created Activities
```bash
# Extract all activity IDs
grep "Activity created" mcp-activity.log | grep -o "act_[a-z0-9]*"

# View activity details
grep "Activity created\|Input:" mcp-activity.log
```

### View Recent Calls
```bash
# Last 5 tool calls
grep "Tool called:" mcp-activity.log | tail -5

# Last 10 log lines
tail -10 mcp-activity.log
```

### Query by Time Range
```bash
# View logs for today
grep "2025-11-24" mcp-activity.log

# View logs for a specific hour (e.g., 10:00-11:00)
grep "T10:" mcp-activity.log
```

## 📈 Log Analysis

### View Topic Distribution
```bash
# Count occurrences of each topic
grep "Topic=" mcp-activity.log | sed 's/.*Topic=\([^,]*\).*/\1/' | sort | uniq -c | sort -rn
```

### View Grade Distribution
```bash
grep "Grade=" mcp-activity.log | sed 's/.*Grade=\([^,]*\).*/\1/' | sort | uniq -c | sort -rn
```

### Performance Analysis
```bash
# View timestamps for each call to calculate intervals
grep "⏰ Time:" mcp-activity.log
```

## 🧹 Log Management

### Clear Logs
```bash
# Clear the log file (Use with caution!)
> mcp-activity.log

# Or delete and recreate
rm mcp-activity.log
touch mcp-activity.log
```

### Archive Logs
```bash
# Backup current log
cp mcp-activity.log "mcp-activity-$(date +%Y%m%d).log"

# Then clear
> mcp-activity.log
```

### Log Rotation (Prevent large files)
```bash
# Keep only the last 1000 lines
tail -1000 mcp-activity.log > mcp-activity.tmp
mv mcp-activity.tmp mcp-activity.log
```

## 🔧 Debugging Tips

### Compare Logs

```bash
# 1. View Cursor's internal log (path varies)
cat ~/Library/Application\ Support/Cursor/logs/.../MCP\ user-promptboard-mcp-mvp.log | grep "\[MCP\]"

# 2. View local file log
cat mcp-activity.log | grep "\[MCP\]"

# You should see the same content (timestamps might differ slightly)
```

### Verify Logging is Active

```bash
# Start real-time monitoring
tail -f mcp-activity.log

# Then call MCP tools in Cursor
# You should see new logs appear immediately
```

## 📝 Benefits

✅ **Locally Accessible** - No need to hunt for Cursor's log directory.
✅ **Real-time Monitoring** - Use `tail -f` to watch as it happens.
✅ **Easy to Analyze** - Use standard tools like grep, awk, etc.
✅ **Persistent** - History is kept even after Cursor restarts.
✅ **Precise Timestamps** - Full ISO timestamps on every line.

## 📈 Log Analysis

### View Call Statistics

```bash
# Count design_match_pairs calls
grep "Tool called: design_match_pairs" mcp-server.log | wc -l

# Count render_excalidraw calls
grep "Tool called: render_excalidraw" mcp-server.log | wc -l

# Count errors
grep "❌ Error" mcp-server.log | wc -l
```

### View Most Used Topics

```bash
# Extract all Topics
grep "Input:" mcp-server.log | grep -o "Topic=[^,]*" | sort | uniq -c | sort -rn
```

### View Activity Creation Time Distribution

```bash
# List all activity IDs and creation times
grep "Activity created" mcp-server.log
```

## 🎨 Custom Logs

If you want to modify the log format, edit `src/mcp-server.ts`:

### Add More Details

```typescript
// In design_match_pairs
console.error(`[MCP] 📝 Input: Grade=${input.grade}, Subject=${input.subject}, Topic=${input.topic}, Pairs=${input.pairs?.length || 0}`);

// You can add:
console.error(`[MCP] 🎯 Pairs content:`, JSON.stringify(input.pairs, null, 2));
```

### Change Log Format

```typescript
// Current format
console.error(`[MCP] 🔧 Tool called: ${name}`);

// Can be changed to
console.error(`${timestamp} | ${name} | START`);
```

### Add Log Levels

```typescript
const LOG_LEVEL = process.env.LOG_LEVEL || 'INFO'; // DEBUG, INFO, WARN, ERROR

function log(level: string, message: string) {
    const levels = ['DEBUG', 'INFO', 'WARN', 'ERROR'];
    if (levels.indexOf(level) >= levels.indexOf(LOG_LEVEL)) {
        console.error(`[${level}] ${message}`);
    }
}

// Usage
log('INFO', `Tool called: ${name}`);
log('DEBUG', `Full args: ${JSON.stringify(args)}`);
```

## 🔧 Environment Variable Control

Add environment variables in `package.json`:

```json
{
  "scripts": {
    "mcp": "npx ts-node src/mcp-server.ts",
    "mcp:verbose": "LOG_LEVEL=DEBUG npx ts-node src/mcp-server.ts",
    "mcp:quiet": "LOG_LEVEL=ERROR npx ts-node src/mcp-server.ts"
  }
}
```

## 📱 Real-time Monitoring (Optional)

### Monitor Logs using tail -f

```bash
# Run server in one terminal
npm run mcp 2> mcp-server.log

# Monitor in another terminal
tail -f mcp-server.log
```

### Monitor Statistics using watch

```bash
# Update statistics every 2 seconds
watch -n 2 'grep "Tool called" mcp-server.log | cut -d: -f3 | sort | uniq -c'
```

## 🎯 Best Practices

1. **Development**: Use verbose logs
   ```bash
   npm run mcp
   ```

2. **Production**: Redirect to file
   ```bash
   npm run mcp 2> logs/mcp-$(date +%Y%m%d).log
   ```

3. **Debugging**: Add `console.error(JSON.stringify(args, null, 2))`

4. **Analysis**: Regularly check log files to understand usage patterns

---

**Important Reminder**:
- MCP uses `stdout` for protocol communication, so logs **MUST** use `stderr` (`console.error`).
- Do not use `console.log`, it will interfere with MCP communication!
