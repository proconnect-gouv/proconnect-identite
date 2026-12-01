//

import { procedure } from "#src/procedure";
import { franceconnect_userinfo } from "@proconnect-gouv/proconnect.identite.database/drizzle";
import { eq } from "drizzle-orm";
import * as z from "zod";

//

const disconnected = z.object({
  inputs: z.object({}),
  outcome: z.object({ connected_at: z.string() }),
});

export const franceconnectDisconnected = procedure
  .input(disconnected.shape.inputs.extend({ user_id: z.number() }))
  .journal(disconnected)
  .mutation(async ({ input: { user_id }, tx }) => {
    const [previous] = await tx
      .delete(franceconnect_userinfo)
      .where(eq(franceconnect_userinfo.user_id, user_id))
      .returning({ created_at: franceconnect_userinfo.created_at });

    if (!previous) {
      return { kind: "franceconnect_identity_not_found", user_id } as const;
    }

    const connected_at = previous.created_at;
    return {
      connected_at,
      journal: { inputs: {}, outcome: { connected_at }, targets: { user_id } },
      kind: "franceconnect_disconnected",
    } as const;
  });
