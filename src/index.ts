#!/usr/bin/env node
/**
 * goclaw-realty — CLI to fetch Zillow data via RealtyAPI.
 *
 * Usage:
 *   export REALTY_API_KEY=your_key
 *   goclaw-realty search byaddress --location "San Francisco, CA" --beds-min 3
 *   goclaw-realty property byaddress --address "123 Main St, SF, CA"
 *   goclaw-realty market zestimate --zpid 12345678
 *   goclaw-realty agent search --location "Los Angeles"
 *   goclaw-realty comp homes --zpid 12345678
 *   goclaw-realty skip byaddress --street "123 Main St" --citystatezip "SF, CA 94105"
 *   goclaw-realty utils limit
 */
import { Command } from "commander";
import { RealtyClient } from "./realty-client.js";
import { registerPropertyCommands } from "./commands/property.js";
import { registerSearchCommands } from "./commands/search.js";
import { registerMarketCommands } from "./commands/market.js";
import { registerComparableCommands } from "./commands/comparable.js";
import { registerAgentCommands } from "./commands/agent.js";
import { registerSkipCommands } from "./commands/skip.js";
import { registerUtilCommands } from "./commands/utils.js";

const apiKey = process.env["REALTY_API_KEY"];
if (!apiKey) {
  console.error("Error: REALTY_API_KEY environment variable is required.");
  console.error("Get your key at https://www.realtyapi.io/login");
  process.exit(1);
}

const client = new RealtyClient(apiKey);

const program = new Command()
  .name("goclaw-realty")
  .description("CLI to fetch Zillow real estate data via RealtyAPI")
  .version("1.0.0");

registerPropertyCommands(program, client);
registerSearchCommands(program, client);
registerMarketCommands(program, client);
registerComparableCommands(program, client);
registerAgentCommands(program, client);
registerSkipCommands(program, client);
registerUtilCommands(program, client);

program.parseAsync(process.argv).catch((err) => {
  console.error("Error:", err instanceof Error ? err.message : String(err));
  process.exit(1);
});
