/**
 * Search commands:
 *   search:byaddress, search:byurl, search:bymls, search:bypolygon,
 *   search:bycoordinates, search:bymapbounds, search:ai, search:offmarket
 *   search:autocomplete
 */
import { Command } from "commander";
import { RealtyClient } from "../realty-client.js";
import { output } from "../output.js";

function addSearchFilters(cmd: Command): Command {
  return cmd
    .option("--status <status>", "Listing status: For_Sale, For_Rent, Sold")
    .option("--page <page>", "Page number (1-5)")
    .option("--sort <sort>", "Sort order: Price_High_to_Low, Price_Low_to_High, Newest, etc.")
    .option("--price-min <min>", "Minimum price")
    .option("--price-max <max>", "Maximum price")
    .option("--beds-min <min>", "Minimum bedrooms")
    .option("--beds-max <max>", "Maximum bedrooms")
    .option("--baths <baths>", "Minimum bathrooms")
    .option("--home-type <type>", "Home type: Houses, Townhomes, Condos, etc.")
    .option("--sqft-min <min>", "Minimum square feet")
    .option("--sqft-max <max>", "Maximum square feet")
    .option("--lot-min <min>", "Minimum lot size")
    .option("--lot-max <max>", "Maximum lot size")
    .option("--year-min <min>", "Minimum year built")
    .option("--year-max <max>", "Maximum year built")
    .option("--max-hoa <hoa>", "Maximum HOA")
    .option("--days-on <days>", "Days on Zillow")
    .option("--sold-in <days>", "Sold in last N days")
    .option("--parking <spots>", "Parking spots")
    .option("--garage", "Must have garage")
    .option("--basement", "Must have basement")
    .option("--single-story", "Single story only")
    .option("--keywords <keywords>", "Keywords filter");
}

function buildSearchParams(opts: Record<string, string | boolean | undefined>): Record<string, string | undefined> {
  const params: Record<string, string | undefined> = {};
  if (opts.status) params.listingStatus = opts.status as string;
  if (opts.page) params.page = opts.page as string;
  if (opts.sort) params.sortOrder = opts.sort as string;
  if (opts.priceMin || opts.priceMax) params.listPriceRange = `${opts.priceMin ?? ""},${opts.priceMax ?? ""}`;
  if (opts.bedsMin) params.bed_min = opts.bedsMin as string;
  if (opts.bedsMax) params.bed_max = opts.bedsMax as string;
  if (opts.baths) params.bathrooms = opts.baths as string;
  if (opts.homeType) params.homeType = opts.homeType as string;
  if (opts.sqftMin || opts.sqftMax) params.squareFeetRange = `${opts.sqftMin ?? ""},${opts.sqftMax ?? ""}`;
  if (opts.lotMin || opts.lotMax) params.lotSizeRange = `${opts.lotMin ?? ""},${opts.lotMax ?? ""}`;
  if (opts.yearMin || opts.yearMax) params.yearBuiltRange = `${opts.yearMin ?? ""},${opts.yearMax ?? ""}`;
  if (opts.maxHoa) params.maxHOA = opts.maxHoa as string;
  if (opts.daysOn) params.daysOnZillow = opts.daysOn as string;
  if (opts.soldIn) params.soldInLast = opts.soldIn as string;
  if (opts.parking) params.parkingSpots = opts.parking as string;
  if (opts.garage) params.haveGarage = "true";
  if (opts.basement) params.mustHaveBasement = "true";
  if (opts.singleStory) params.singleStoryOnly = "true";
  if (opts.keywords) params.keywords = opts.keywords as string;
  return params;
}

export function registerSearchCommands(program: Command, client: RealtyClient) {
  const search = program.command("search").description("Search properties on Zillow");

  search
    .command("autocomplete")
    .description("Autocomplete suggestions")
    .requiredOption("--query <query>", "Search query")
    .action(async (opts) => {
      const data = await client.get("/autocomplete", { query: opts.query });
      output(data);
    });

  addSearchFilters(
    search
      .command("byaddress")
      .description("Search properties by location/address")
      .requiredOption("--location <location>", "Location or address")
  ).action(async (opts) => {
    const params = { location: opts.location, ...buildSearchParams(opts) };
    const data = await client.get("/search/byaddress", params);
    output(data);
  });

  search
    .command("byurl")
    .description("Search by Zillow search URL")
    .requiredOption("--url <url>", "Zillow search URL")
    .option("--page <page>", "Page number")
    .action(async (opts) => {
      const data = await client.get("/search/byurl", { url: opts.url, page: opts.page });
      output(data);
    });

  search
    .command("bymls")
    .description("Search by MLS number")
    .requiredOption("--mls <mls>", "MLS number")
    .action(async (opts) => {
      const data = await client.get("/search/bymls", { mls: opts.mls });
      output(data);
    });

  addSearchFilters(
    search
      .command("bypolygon")
      .description("Search by polygon coordinates")
      .requiredOption("--polygon <coords>", "Polygon coordinates (JSON array)")
  ).action(async (opts) => {
    const params = { polygon: opts.polygon, ...buildSearchParams(opts) };
    const data = await client.get("/search/bypolygon", params);
    output(data);
  });

  addSearchFilters(
    search
      .command("bycoordinates")
      .description("Search by lat/lng/radius")
      .requiredOption("--lat <lat>", "Latitude")
      .requiredOption("--lng <lng>", "Longitude")
      .requiredOption("--radius <radius>", "Radius in miles")
  ).action(async (opts) => {
    const params = { lat: opts.lat, lng: opts.lng, radius: opts.radius, ...buildSearchParams(opts) };
    const data = await client.get("/search/bycoordinates", params);
    output(data);
  });

  addSearchFilters(
    search
      .command("bymapbounds")
      .description("Search by map bounds")
      .requiredOption("--north <north>", "North latitude")
      .requiredOption("--south <south>", "South latitude")
      .requiredOption("--east <east>", "East longitude")
      .requiredOption("--west <west>", "West longitude")
  ).action(async (opts) => {
    const params = {
      north: opts.north, south: opts.south,
      east: opts.east, west: opts.west,
      ...buildSearchParams(opts),
    };
    const data = await client.get("/search/bymapbounds", params);
    output(data);
  });

  search
    .command("ai")
    .description("AI-powered natural language search")
    .requiredOption("--prompt <prompt>", "Natural language search prompt")
    .option("--page <page>", "Page number")
    .action(async (opts) => {
      const data = await client.get("/search/by-ai-prompt", { prompt: opts.prompt, page: opts.page });
      output(data);
    });

  addSearchFilters(
    search
      .command("offmarket")
      .description("Off-market property search by ZIP")
      .requiredOption("--zip <zip>", "ZIP code")
  ).action(async (opts) => {
    const params = { zip: opts.zip, ...buildSearchParams(opts) };
    const data = await client.get("/search/offmarket", params);
    output(data);
  });
}
