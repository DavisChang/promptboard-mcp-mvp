/**
 * JSON Schemas for MCP Tools
 * These schemas define the input/output formats for the MCP server tools.
 */

export const DesignMatchPairsInputSchema = {
    type: "object",
    properties: {
        grade: {
            type: "string",
            description: "Grade level (e.g., G1, G2, G3)",
        },
        subject: {
            type: "string",
            description: "Subject area (e.g., English, Math, Science)",
        },
        topic: {
            type: "string",
            description: "Topic or theme of the activity",
        },
        locale: {
            type: "string",
            description: "Locale for the activity (default: zh-TW)",
            default: "zh-TW",
        },
        instructions: {
            type: "string",
            description: "Instructions for students",
        },
        pairs: {
            type: "array",
            description: "Array of left-right pairs to match",
            items: {
                type: "object",
                properties: {
                    left: {
                        type: "string",
                        description: "Left side content",
                    },
                    right: {
                        type: "string",
                        description: "Right side content",
                    },
                },
                required: ["left", "right"],
            },
            minItems: 1,
        },
    },
    required: ["pairs"],
} as const;

export const MatchPairsActivitySchema = {
    type: "object",
    properties: {
        activityId: { type: "string" },
        type: { type: "string", enum: ["match_pairs"] },
        locale: { type: "string" },
        grade: { type: "string" },
        subject: { type: "string" },
        topic: { type: "string" },
        instructions: { type: "string" },
        pairs: {
            type: "array",
            items: {
                type: "object",
                properties: {
                    pairId: { type: "string" },
                    score: { type: "number" },
                    left: {
                        type: "object",
                        properties: {
                            itemId: { type: "string" },
                            text: { type: "string" },
                        },
                        required: ["itemId"],
                    },
                    right: {
                        type: "object",
                        properties: {
                            itemId: { type: "string" },
                            text: { type: "string" },
                        },
                        required: ["itemId"],
                    },
                },
                required: ["pairId", "score", "left", "right"],
            },
        },
        layout: {
            type: "object",
            properties: {
                columns: { type: "number" },
                rows: { type: "number" },
                leftColumnX: { type: "number" },
                rightColumnX: { type: "number" },
                rowStartY: { type: "number" },
                rowGap: { type: "number" },
            },
            required: [
                "columns",
                "rows",
                "leftColumnX",
                "rightColumnX",
                "rowStartY",
                "rowGap",
            ],
        },
        tracking: {
            type: "object",
            properties: {
                activityKey: { type: "string" },
                version: { type: "number" },
                eventPrefix: { type: "string" },
            },
            required: ["activityKey", "version", "eventPrefix"],
        },
    },
    required: [
        "activityId",
        "type",
        "locale",
        "instructions",
        "pairs",
        "layout",
        "tracking",
    ],
} as const;
