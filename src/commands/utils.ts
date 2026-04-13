/**
 * Utility commands:
 *   utils:status, utils:limit, utils:image-mask
 */
import { Command } from "commander";
import { RealtyClient } from "../realty-client.js";
import { output } from "../output.js";

export function registerUtilCommands(program: Command, client: RealtyClient) {
  const utils = program.command("utils").description("Utility endpoints");

  utils
    .command("status")
    .description("API health check")
    .action(async () => {
      const data = await client.get("/check-status");
      output(data);
    });

  utils
    .command("limit")
    .description("Check API usage limits")
    .action(async () => {
      const data = await client.get("/api-limit-check");
      output(data);
    });

  utils
    .command("image-mask")
    .description("Image masking")
    .requiredOption("--url <url>", "Image URL")
    .action(async (opts) => {
      const data = await client.get("/image-mask", { url: opts.url });
      output(data);
    });
}
