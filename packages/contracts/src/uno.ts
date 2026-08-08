import z from "zod";

export const UnoSchema =
  z.object({
    move: z.string(),
  });
