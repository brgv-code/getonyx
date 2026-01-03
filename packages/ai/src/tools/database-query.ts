import { z } from "zod";
import { tool } from "ai";
import type { SupabaseClient } from "@saas-template/database";

export function createDatabaseQueryTool(supabase: SupabaseClient) {
  return tool({
    description: "Query the database for information. Use this to retrieve user data, records, or any stored information.",
    parameters: z.object({
      table: z.string().describe("The name of the table to query"),
      columns: z
        .array(z.string())
        .optional()
        .describe("Specific columns to retrieve. If not provided, all columns are returned."),
      filters: z
        .record(z.any())
        .optional()
        .describe("Key-value pairs to filter results (e.g., { user_id: '123' })"),
      limit: z.number().optional().describe("Maximum number of results to return"),
    }),
    execute: async ({ table, columns, filters, limit }) => {
      try {
        let query = supabase.from(table).select(columns?.join(",") || "*");

        if (filters) {
          Object.entries(filters).forEach(([key, value]) => {
            query = query.eq(key, value);
          });
        }

        if (limit) {
          query = query.limit(limit);
        }

        const { data, error } = await query;

        if (error) {
          return {
            error: "Database query failed",
            message: error.message,
          };
        }

        return {
          results: data,
          count: data?.length || 0,
        };
      } catch (error) {
        return {
          error: "Database query failed",
          message: error instanceof Error ? error.message : "Unknown error",
        };
      }
    },
  });
}

