//

import type {
  ActivityTargets,
  Actor,
  ContextMap,
  RuntimeContext,
} from "#src/activity";
import type { IdentiteTransaction } from "#src/database";
import { insertActivity } from "#src/journal";
import * as z from "zod";

//

type ActivityContext = ContextMap[string];

type SchemaMap = Record<string, z.ZodType<ActivityContext>>;

// A row the action causes for someone else, one of the actions its procedure
// declares in `causes`, written by the runtime after the action's own row,
// under `{ type: "app", job }`, with `cause_activity_id` pointing at it;
// `context` is parsed by the schema declared for `action`.
type Caused<Causes extends SchemaMap> = {
  [Action in keyof Causes & string]: {
    action: Action;
    context: z.output<Causes[Action]>;
    job: string;
    targets: ActivityTargets;
  };
}[keyof Causes & string];

// The row the mutation writes, whole: `inputs` and `outcome` are parsed by the
// action's context schema, `targets` fill the row's columns. Every `inputs`
// key is named, optional ones included (`undefined` when absent), so a port
// cannot drop a field the schema journals.
type Journal<
  Context extends ActivityContext,
  Causes extends SchemaMap = SchemaMap,
> = {
  cause_activity_id?: number;
  caused?: ReadonlyArray<Caused<Causes>>;
  inputs: {
    [Key in keyof Required<Context["inputs"]>]: Context["inputs"][Key];
  };
  outcome: Context["outcome"];
  targets: ActivityTargets;
};

type Result<
  Context extends ActivityContext,
  Causes extends SchemaMap = SchemaMap,
> = {
  kind: string;
  journal?: Journal<Context, Causes>;
};

type Mutation<Input, Returned> = (args: {
  actor: Actor;
  input: Input;
  tx: IdentiteTransaction;
}) => Promise<Returned>;

// What the runtime needs from any procedure, whatever its types: the schemas
// it publishes and a runner that parses the call, then mutates inside `tx`.
type Leaf = {
  context: z.ZodType<ActivityContext>;
  input: z.ZodType;
  prepare: (
    raw: unknown,
    actor: Actor,
  ) => (tx: IdentiteTransaction) => Promise<{
    journal?: {
      cause_activity_id: number | undefined;
      caused: ReadonlyArray<{
        action: string;
        context: ActivityContext;
        job: string;
        targets: ActivityTargets;
      }>;
      context: ActivityContext;
      targets: ActivityTargets;
    };
    returned: object;
  }>;
};

export type Procedure<
  Input,
  Context extends ActivityContext,
  Returned extends Result<Context>,
> = Omit<Leaf, "context" | "input"> & {
  context: z.ZodType<Context>;
  input: z.ZodType<Input>;
  mutation: Mutation<Input, Returned>;
};

export type Procedures = { [key: string]: Procedures | Leaf };

export type Client<R> = {
  [Key in keyof R]: R[Key] extends {
    mutation: Mutation<infer Input, infer Returned>;
  }
    ? { mutate: (input: Input) => Promise<MutateResult<Returned>> }
    : Client<R[Key]>;
};

type MutateResult<Returned> = Returned extends { journal: unknown }
  ? Omit<Returned, "journal"> & { activity_id: number }
  : Returned;

export type ContextSchemasOf<
  R,
  Prefix extends string = "",
> = UnionToIntersection<
  {
    [Key in keyof R & string]: R[Key] extends { context: infer Schema }
      ? { [Action in `${Prefix}${Key}`]: Schema }
      : ContextSchemasOf<R[Key], `${Prefix}${Key}.`>;
  }[keyof R & string]
>;

type UnionToIntersection<Union> = (
  Union extends unknown ? (value: Union) => void : never
) extends (value: infer Intersection) => void
  ? Intersection
  : never;

export type Disjoint<A, B> = [Extract<keyof A, keyof B>] extends [never]
  ? unknown
  : { duplicate_action: Extract<keyof A, keyof B> };

// A local procedure writing a published action journals with a schema of the
// same type as that action's; other types fail to compile.
export type FromPublished<R, Published extends SchemaMap> = [
  Drifted<R, Published>,
] extends [never]
  ? unknown
  : { not_built_from_published_schema: Drifted<R, Published> };

type Drifted<R, Published extends SchemaMap, Prefix extends string = ""> = {
  [Key in keyof R & string]: R[Key] extends {
    context: z.ZodType<infer Context>;
    prepare: unknown;
  }
    ? `${Prefix}${Key}` extends keyof Published
      ? Same<Context, z.output<Published[`${Prefix}${Key}`]>> extends true
        ? never
        : `${Prefix}${Key}`
      : `${Prefix}${Key}`
    : Drifted<R[Key], Published, `${Prefix}${Key}.`>;
}[keyof R & string];

type Same<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false;

// `input` validates the whole call; nothing in it is journaled by itself.
// The mutation writes the row's `inputs` and `outcome` in `journal`, parsed by
// the `journal` schema, so a field reaches the row only where it is named
// there and the schema has a key for it. That holds because published schemas
// are plain `z.object`s, which strip unknown keys: a loose or catch-all one
// would store whatever the mutation names.
export const procedure = {
  input: <Input>(input: z.ZodType<Input>) => ({
    journal: <Context extends ActivityContext>(
      context: z.ZodType<Context>,
    ) => ({
      causes: <Causes extends SchemaMap>(causes: Causes) => ({
        mutation: <Returned extends Result<Context, Causes>>(
          mutation: Mutation<Input, Returned>,
        ) => build(input, context, causes, mutation),
      }),
      mutation: <Returned extends Result<Context, {}>>(
        mutation: Mutation<Input, Returned>,
      ) => build(input, context, {}, mutation),
    }),
  }),
};

function build<
  Input,
  Context extends ActivityContext,
  Causes extends SchemaMap,
  Returned extends Result<Context, Causes>,
>(
  input: z.ZodType<Input>,
  context: z.ZodType<Context>,
  causes: Causes,
  mutation: Mutation<Input, Returned>,
): Procedure<Input, Context, Returned> {
  return {
    context,
    input,
    mutation,
    prepare: (raw, actor) => {
      const parsed = input.parse(raw);
      return async (tx) => {
        const { journal, ...returned } = await mutation({
          actor,
          input: parsed,
          tx,
        });
        if (!journal) return { returned };
        const {
          cause_activity_id,
          caused = [],
          inputs,
          outcome,
          targets,
        } = journal;
        return {
          journal: {
            cause_activity_id,
            caused: caused.map((row) => ({
              ...row,
              context: causes[row.action].parse(row.context),
            })),
            context: context.parse({ inputs, outcome }),
            targets,
          },
          returned,
        };
      };
    },
  };
}

export function contextSchemasOf<P extends Procedures>(
  procedures: P,
): ContextSchemasOf<P> {
  const schemas = leaves(procedures, []).map(([action, leaf]) => [
    action,
    leaf.context,
  ]);
  return Object.fromEntries(schemas) as ContextSchemasOf<P>;
}

export function mergeContextSchemas<A extends SchemaMap, B extends SchemaMap>(
  standalone: A,
  procedures: B & Disjoint<A, B>,
): A & B {
  for (const action of Object.keys(procedures)) {
    if (action in standalone) throw new Error(`duplicate action ${action}`);
  }
  return { ...standalone, ...procedures };
}

export function mergeProcedures<R extends Procedures, A extends Procedures>(
  runtime: R,
  app: A | undefined,
): R & A {
  return deepMerge(runtime, app ?? {}, []) as R & A;
}

function deepMerge(a: Procedures, b: Procedures, path: string[]): Procedures {
  const merged: Procedures = { ...a };
  for (const [key, node] of Object.entries(b)) {
    const existing = merged[key];
    if (!existing) {
      merged[key] = node;
      continue;
    }
    if (isLeaf(existing) || isLeaf(node)) {
      throw new Error(`duplicate action ${[...path, key].join(".")}`);
    }
    merged[key] = deepMerge(existing, node, [...path, key]);
  }
  return merged;
}

function isLeaf(node: Procedures | Leaf): node is Leaf {
  return "prepare" in node && typeof node["prepare"] === "function";
}

function leaves(procedures: Procedures, path: string[]): [string, Leaf][] {
  return Object.entries(procedures).flatMap(([key, node]) => {
    if (!isLeaf(node)) return leaves(node, [...path, key]);
    const leaf: [string, Leaf] = [[...path, key].join("."), node];
    return [leaf];
  });
}

export function bindProcedures<P extends Procedures>(
  procedures: P,
  { actor, app, db }: RuntimeContext,
  path: string[] = [],
): Client<P> {
  const entries = Object.entries(procedures).map(([key, node]) => {
    if (!isLeaf(node)) {
      return [key, bindProcedures(node, { actor, app, db }, [...path, key])];
    }
    const action = [...path, key].join(".");
    const mutate = async (raw: unknown) => {
      const run = node.prepare(raw, actor);
      return db.transaction(async (tx) => {
        const { journal, returned } = await run(tx);
        if (!journal) return returned;
        const { activity_id } = await insertActivity<ContextMap>(tx, {
          action,
          actor,
          app,
          cause_activity_id: journal.cause_activity_id,
          context: journal.context,
          ...journal.targets,
        });
        for (const caused of journal.caused) {
          await insertActivity<ContextMap>(tx, {
            action: caused.action,
            actor: { job: caused.job, type: "app" },
            app,
            cause_activity_id: activity_id,
            context: caused.context,
            ...caused.targets,
          });
        }
        return { ...returned, activity_id };
      });
    };
    return [key, { mutate }];
  });
  return Object.fromEntries(entries) as Client<P>;
}
