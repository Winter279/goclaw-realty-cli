/**
 * Comparable & nearby property commands:
 *   comp:homes, comp:similar, comp:nearby
 */
import { Command } from "commander";
import { RealtyClient } from "../realty-client.js";
import { output } from "../output.js";

export function registerComparableCommands(program: Command, client: RealtyClient) {
  const comp = program.command("comp").description("Comparable, similar & nearby properties");

  comp
    .command("homes")
    .description("Comparable homes (by zpid, url, or address)")
    .option("--zpid <zpid>", "Zillow Property ID")
    .option("--url <url>", "Zillow property URL")
    .option("--address <address>", "Property address")
    .action(async (opts) => {
      const params: Record<string, string | undefined> = {};
      if (opts.zpid) params.zpid = opts.zpid;
      if (opts.url) params.url = opts.url;
      if (opts.address) params.address = opts.address;
      const data = await client.get("/comparable_homes", params);
      output(data);
    });

  comp
    .command("similar")
    .description("Similar properties")
    .requiredOption("--zpid <zpid>", "Zillow Property ID")
    .action(async (opts) => {
      const data = await client.get("/similar_properties", { zpid: opts.zpid });
      output(data);
    });

  comp
    .command("nearby")
    .description("Nearby properties")
    .requiredOption("--zpid <zpid>", "Zillow Property ID")
    .action(async (opts) => {
      const data = await client.get("/nearby_properties", { zpid: opts.zpid });
      output(data);
    });
}
