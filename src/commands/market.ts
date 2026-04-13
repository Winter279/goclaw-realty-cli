/**
 * Market data & history commands:
 *   market:zestimate, market:rent-zestimate, market:listing-price,
 *   market:zestimate-change, market:tax-assessment, market:tax-paid,
 *   market:price-history, market:tax-history, market:zhvi, market:rental-trends
 */
import { Command } from "commander";
import { RealtyClient } from "../realty-client.js";
import { output } from "../output.js";

export function registerMarketCommands(program: Command, client: RealtyClient) {
  const market = program.command("market").description("Market data & price history");

  market
    .command("zestimate")
    .description("Zestimate home value history (10 years)")
    .requiredOption("--zpid <zpid>", "Zillow Property ID")
    .action(async (opts) => {
      const data = await client.get("/zestimate_history", { zpid: opts.zpid });
      output(data);
    });

  market
    .command("rent-zestimate")
    .description("Rental Zestimate history")
    .requiredOption("--zpid <zpid>", "Zillow Property ID")
    .action(async (opts) => {
      const data = await client.get("/rent_zestimate_history", { zpid: opts.zpid });
      output(data);
    });

  market
    .command("listing-price")
    .description("Listing price data")
    .requiredOption("--zpid <zpid>", "Zillow Property ID")
    .action(async (opts) => {
      const data = await client.get("/listing_price", { zpid: opts.zpid });
      output(data);
    });

  market
    .command("zestimate-change")
    .description("Zestimate percent change")
    .requiredOption("--zpid <zpid>", "Zillow Property ID")
    .action(async (opts) => {
      const data = await client.get("/zestimate_percent_change", { zpid: opts.zpid });
      output(data);
    });

  market
    .command("tax-assessment")
    .description("Tax assessment history")
    .requiredOption("--zpid <zpid>", "Zillow Property ID")
    .action(async (opts) => {
      const data = await client.get("/tax_assessment_history", { zpid: opts.zpid });
      output(data);
    });

  market
    .command("tax-paid")
    .description("Tax payment history")
    .requiredOption("--zpid <zpid>", "Zillow Property ID")
    .action(async (opts) => {
      const data = await client.get("/tax_paid_history", { zpid: opts.zpid });
      output(data);
    });

  market
    .command("price-history")
    .description("Price history")
    .requiredOption("--zpid <zpid>", "Zillow Property ID")
    .action(async (opts) => {
      const data = await client.get("/pricehistory", { zpid: opts.zpid });
      output(data);
    });

  market
    .command("tax-history")
    .description("Tax info history")
    .requiredOption("--zpid <zpid>", "Zillow Property ID")
    .action(async (opts) => {
      const data = await client.get("/taxinfohistory", { zpid: opts.zpid });
      output(data);
    });

  market
    .command("zhvi")
    .description("Zillow Home Value Index by region")
    .requiredOption("--region <region>", "Region name or ZIP")
    .action(async (opts) => {
      const data = await client.get("/housingmarket-zhvi", { region: opts.region });
      output(data);
    });

  market
    .command("rental-trends")
    .description("Rental market trends by city/ZIP")
    .requiredOption("--location <location>", "City or ZIP code")
    .action(async (opts) => {
      const data = await client.get("/rentalmarkettrends", { location: opts.location });
      output(data);
    });

  market
    .command("mortgage-rates")
    .description("Current mortgage rates")
    .action(async () => {
      const data = await client.get("/currentmortgagerates");
      output(data);
    });
}
