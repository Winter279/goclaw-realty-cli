/**
 * Property info commands:
 *   property:byaddress, property:byzpid, property:byurl
 *   property:trimmed-address, property:trimmed-zpid, property:trimmed-url
 */
import { Command } from "commander";
import { RealtyClient } from "../realty-client.js";
import { output } from "../output.js";

export function registerPropertyCommands(program: Command, client: RealtyClient) {
  const prop = program.command("property").description("Property details");

  prop
    .command("byaddress")
    .description("Full property details by address (1-3 credits)")
    .requiredOption("--address <address>", "Full property address")
    .action(async (opts) => {
      const data = await client.get("/pro/byaddress", { propertyaddress: opts.address });
      output(data);
    });

  prop
    .command("byzpid")
    .description("Full property details by Zillow Property ID")
    .requiredOption("--zpid <zpid>", "Zillow Property ID")
    .action(async (opts) => {
      const data = await client.get("/pro/byzpid", { zpid: opts.zpid });
      output(data);
    });

  prop
    .command("byurl")
    .description("Full property details by Zillow URL")
    .requiredOption("--url <url>", "Zillow property URL")
    .action(async (opts) => {
      const data = await client.get("/pro/byurl", { url: opts.url });
      output(data);
    });

  prop
    .command("address")
    .description("Trimmed property details by address (1 credit)")
    .requiredOption("--address <address>", "Full property address")
    .action(async (opts) => {
      const data = await client.get("/property/address", { address: opts.address });
      output(data);
    });

  prop
    .command("zpid")
    .description("Trimmed property details by ZPID")
    .requiredOption("--zpid <zpid>", "Zillow Property ID")
    .action(async (opts) => {
      const data = await client.get("/property/zpid", { zpid: opts.zpid });
      output(data);
    });

  prop
    .command("url")
    .description("Trimmed property details by URL")
    .requiredOption("--url <url>", "Zillow property URL")
    .action(async (opts) => {
      const data = await client.get("/property/url", { url: opts.url });
      output(data);
    });

  prop
    .command("images")
    .description("Get property images")
    .requiredOption("--zpid <zpid>", "Zillow Property ID")
    .action(async (opts) => {
      const data = await client.get("/propertyimages", { zpid: opts.zpid });
      output(data);
    });

  prop
    .command("climate")
    .description("Climate data for a property")
    .requiredOption("--zpid <zpid>", "Zillow Property ID")
    .action(async (opts) => {
      const data = await client.get("/climate", { zpid: opts.zpid });
      output(data);
    });

  prop
    .command("walkscore")
    .description("Walk/Transit/Bike scores")
    .requiredOption("--zpid <zpid>", "Zillow Property ID")
    .action(async (opts) => {
      const data = await client.get("/walktransitbike", { zpid: opts.zpid });
      output(data);
    });

  prop
    .command("lotid")
    .description("Get lot ID from address")
    .requiredOption("--address <address>", "Property address")
    .action(async (opts) => {
      const data = await client.get("/lotidfromaddress", { address: opts.address });
      output(data);
    });

  prop
    .command("apartment")
    .description("Apartment details")
    .requiredOption("--zpid <zpid>", "Zillow Property ID")
    .action(async (opts) => {
      const data = await client.get("/apartmentdetails", { zpid: opts.zpid });
      output(data);
    });

  prop
    .command("owner-agent")
    .description("Owner, agent, and listing info")
    .requiredOption("--zpid <zpid>", "Zillow Property ID")
    .action(async (opts) => {
      const data = await client.get("/owner_agent_listedbyinfo", { zpid: opts.zpid });
      output(data);
    });
}
