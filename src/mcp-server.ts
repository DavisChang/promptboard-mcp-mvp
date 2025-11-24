#!/usr/bin/env node

/**
 * MCP Server for Promptboard Match Pairs MVP
 *
 * This server exposes two tools:
 * 1. design_match_pairs - Design a match pairs activity from teacher input
 * 2. render_excalidraw - Render an activity to Excalidraw scene JSON
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
    CallToolRequestSchema,
    ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

import { designMatchPairsActivity } from "./designer";
import { renderMatchPairsToScene } from "./renderer";
import {
    DesignMatchPairsInputSchema,
    MatchPairsActivitySchema,
} from "./schemas";

import * as fs from "fs";
import * as path from "path";

/**
 * File logging setup
 * Logs are written to mcp-activity.log in the project root
 */
const LOG_FILE = path.join(__dirname, "..", "mcp-activity.log");

// Create a write stream for logging
const logStream = fs.createWriteStream(LOG_FILE, { flags: "a" });

/**
 * Log to both stderr (for Cursor) and file (for local viewing)
 */
function log(message: string) {
    const timestamp = new Date().toISOString();
    const logMessage = `${timestamp} ${message}\n`;
    
    // Write to stderr (captured by Cursor)
    console.error(message);
    
    // Write to file (for local viewing)
    logStream.write(logMessage);
}

/**
 * Create the MCP server instance
 */
const server = new Server(
    {
        name: "promptboard-mcp-mvp",
        version: "1.0.0",
    },
    {
        capabilities: {
            tools: {},
        },
    }
);

/**
 * Handler for listing available tools
 */
server.setRequestHandler(ListToolsRequestSchema, async () => {
    log("[MCP] 📋 Tools list requested");
    return {
        tools: [
            {
                name: "design_match_pairs",
                description:
                    "Design a match-pairs activity from teacher-friendly input. " +
                    "Takes grade, subject, topic, and pairs of content to match. " +
                    "Returns a complete activity with IDs, tracking metadata, and layout information.",
                inputSchema: DesignMatchPairsInputSchema,
            },
            {
                name: "render_excalidraw",
                description:
                    "Render a match-pairs activity to Excalidraw scene JSON. " +
                    "Takes a MatchPairsActivity object and returns Excalidraw-compatible JSON " +
                    "that can be pasted directly into Excalidraw or saved as a .excalidraw file.",
                inputSchema: {
                    type: "object",
                    properties: {
                        activity: MatchPairsActivitySchema,
                    },
                    required: ["activity"],
                },
            },
        ],
    };
});

/**
 * Handler for tool calls
 */
server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;
    const timestamp = new Date().toISOString();

    // Log incoming request
    log(`\n[MCP] 🔧 Tool called: ${name}`);
    log(`[MCP] ⏰ Time: ${timestamp}`);

    try {
        if (!args) {
            throw new Error("Missing arguments");
        }

        switch (name) {
            case "design_match_pairs": {
                // Log input details
                const input = args as any;
                log(`[MCP] 📝 Input: Grade=${input.grade}, Subject=${input.subject}, Topic=${input.topic}, Pairs=${input.pairs?.length || 0}`);
                
                // Validate and call designer
                const activity = designMatchPairsActivity(args as any);
                
                // Log success
                log(`[MCP] ✅ Activity created: ${activity.activityId}`);
                log(`[MCP] 📊 Pairs: ${activity.pairs.length}, Layout: ${activity.layout.columns}x${activity.layout.rows}`);

                return {
                    content: [
                        {
                            type: "text",
                            text: JSON.stringify(activity, null, 2),
                        },
                    ],
                };
            }

            case "render_excalidraw": {
                // Validate input has activity
                if (!args.activity) {
                    throw new Error("Missing required parameter: activity");
                }

                const activityInput = args.activity as any;
                log(`[MCP] 🎨 Rendering activity: ${activityInput.activityId || 'unknown'}`);

                // Call renderer
                const scene = renderMatchPairsToScene(args.activity as any);
                
                // Log success
                log(`[MCP] ✅ Scene rendered: ${scene.elements.length} elements`);

                return {
                    content: [
                        {
                            type: "text",
                            text: JSON.stringify(scene, null, 2),
                        },
                    ],
                };
            }

            default:
                log(`[MCP] ❌ Unknown tool: ${name}`);
                throw new Error(`Unknown tool: ${name}`);
        }
    } catch (error) {
        const errorMessage =
            error instanceof Error ? error.message : String(error);
        log(`[MCP] ❌ Error: ${errorMessage}`);
        log(`[MCP] 📍 Stack trace: ${error}`);
        
        return {
            content: [
                {
                    type: "text",
                    text: `Error: ${errorMessage}`,
                },
            ],
            isError: true,
        };
    }
});

/**
 * Start the server
 */
async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);

    // Log to stderr since stdout is used for MCP communication
    log("=".repeat(60));
    log("🚀 Promptboard Match Pairs MCP Server");
    log("📡 Protocol: MCP (Model Context Protocol)");
    log("🔌 Transport: stdio");
    log("⏰ Started at: " + new Date().toISOString());
    log("📁 Log file: " + LOG_FILE);
    log("=".repeat(60));
    log("✅ Server ready and waiting for requests...\n");
}

main().catch((error) => {
    console.error("Fatal error in main():", error);
    process.exit(1);
});
