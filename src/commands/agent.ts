/**
 * Agent commands:
 *   agent:search, agent:details, agent:for-sale, agent:for-rent,
 *   agent:sold, agent:reviews
 */
import { Command } from "commander";
import { RealtyClient } from "../realty-client.js";
import { output } from "../output.js";

export function registerAgentCommands(program: Command, client: RealtyClient) {
  const agent = program.command("agent").description("Zillow agent data");

  agent
    .command("search")
    .description("Search for agents")
    .requiredOption("--location <location>", "Location to search")
    .option("--page <page>", "Page number")
    .action(async (opts) => {
      const data = await client.get("/agentsearch", { location: opts.location, page: opts.page });
      output(data);
    });

  agent
    .command("details")
    .description("Agent profile details")
    .requiredOption("--agent-id <id>", "Agent ID or encoded Zillow ID")
    .action(async (opts) => {
      const data = await client.get("/agentdetails", { agentId: opts.agentId });
      output(data);
    });

  agent
    .command("for-sale")
    .description("Agent's for-sale listings")
    .requiredOption("--agent-id <id>", "Agent ID")
    .option("--page <page>", "Page number")
    .action(async (opts) => {
      const data = await client.get("/agentforsaleproperties", { agentId: opts.agentId, page: opts.page });
      output(data);
    });

  agent
    .command("for-rent")
    .description("Agent's rental listings")
    .requiredOption("--agent-id <id>", "Agent ID")
    .option("--page <page>", "Page number")
    .action(async (opts) => {
      const data = await client.get("/agentforrentproperties", { agentId: opts.agentId, page: opts.page });
      output(data);
    });

  agent
    .command("sold")
    .description("Agent's sold properties")
    .requiredOption("--agent-id <id>", "Agent ID")
    .option("--page <page>", "Page number")
    .action(async (opts) => {
      const data = await client.get("/agentsoldproperties", { agentId: opts.agentId, page: opts.page });
      output(data);
    });

  agent
    .command("reviews")
    .description("Agent reviews")
    .requiredOption("--agent-id <id>", "Agent ID")
    .option("--page <page>", "Page number")
    .action(async (opts) => {
      const data = await client.get("/agentreviews", { agentId: opts.agentId, page: opts.page });
      output(data);
    });
}
