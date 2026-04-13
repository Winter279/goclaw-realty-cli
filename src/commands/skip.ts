/**
 * Skip tracing commands (10 credits each):
 *   skip:byaddress, skip:details
 */
import { Command } from "commander";
import { RealtyClient } from "../realty-client.js";
import { output } from "../output.js";

export function registerSkipCommands(program: Command, client: RealtyClient) {
  const skip = program.command("skip").description("Skip tracing (10 credits per call)");

  skip
    .command("byaddress")
    .description("Find person IDs by address")
    .requiredOption("--street <street>", "Street address")
    .requiredOption("--citystatezip <csz>", "City, State ZIP")
    .action(async (opts) => {
      const data = await client.get("/skip/byaddress", {
        street: opts.street,
        citystatezip: opts.citystatezip,
      });
      output(data);
    });

  skip
    .command("details")
    .description("Get phone, email, relatives by person ID")
    .requiredOption("--person-id <id>", "Person ID from skip:byaddress")
    .action(async (opts) => {
      const data = await client.get("/skip/detailsbyid", { personId: opts.personId });
      output(data);
    });
}
