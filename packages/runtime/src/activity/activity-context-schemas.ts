//

import { certificationDirigeantActivities } from "#src/certification";
import { franceconnectActivities } from "#src/franceconnect";
import { membershipActivities } from "#src/memberships";
import { moderationActivities } from "#src/moderations";
import { contextSchemasOf, mergeContextSchemas } from "#src/procedure";
import { runtimeProcedures } from "#src/procedures";
import { userActivities } from "#src/users";
import type { ContextsOf } from "./types.js";

//

export const activityContextSchemas = mergeContextSchemas(
  {
    ...certificationDirigeantActivities,
    ...franceconnectActivities,
    ...membershipActivities,
    ...moderationActivities,
    ...userActivities,
  },
  contextSchemasOf(runtimeProcedures),
);

export type ActivityContexts = ContextsOf<typeof activityContextSchemas>;
