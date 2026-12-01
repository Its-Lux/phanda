/**
 * Corrections to the generated Supabase types.
 *
 * Never edit database.ts by hand: it is regenerated after every migration.
 * Put every correction here instead. The rest of the app imports Database
 * and the helper types from this file, never from database.ts.
 *
 * Why corrections are needed:
 * - Function results: the generator marks every returned column as never
 *   null, even when the SQL can return null.
 * - Views: the generator marks every column as nullable, even when the
 *   source column can never be null.
 *
 * Add an entry only for the functions and views a feature actually uses,
 * and check each nullable field against the SQL definition, for example:
 *   select pg_get_functiondef('public.search_catalogue'::regproc);
 */
import type { MergeDeep, Simplify } from 'type-fest'

import type { Database as GeneratedDatabase } from './database'

type GeneratedPublic = GeneratedDatabase['public']
type GeneratedFunctions = GeneratedPublic['Functions']
type GeneratedViews = GeneratedPublic['Views']

/** Marks the listed keys of T as possibly null. */
type WithNullable<T, K extends keyof T> = Simplify<Omit<T, K> & { [P in K]: T[P] | null }>

/** Marks the listed keys of T as never null. */
type WithNonNullable<T, K extends keyof T> = Simplify<Omit<T, K> & { [P in K]: NonNullable<T[P]> }>

/** One row of a set-returning function, as generated. */
type GeneratedFunctionRow<F extends keyof GeneratedFunctions> =
  GeneratedFunctions[F]['Returns'] extends readonly (infer R)[] ? R : never

/** One row of a view, as generated. */
type GeneratedViewRow<V extends keyof GeneratedViews> = GeneratedViews[V]['Row']

// Used by view entries. Exported so noUnusedLocals stays quiet while no
// view needs a correction yet.
export type { WithNonNullable, GeneratedViewRow }

type Overrides = {
  public: {
    Functions: {
      search_catalogue: {
        // Inferred from migration 17, verify with pg_get_functiondef:
        // description is a nullable column, a product may have no image,
        // and a product with no active variants has no "from" price.
        Returns: WithNullable<
          GeneratedFunctionRow<'search_catalogue'>,
          'description' | 'primary_image_path' | 'from_price_cents'
        >[]
      }
    }
    Views: Record<never, never>
  }
}

/** The corrected database type. Pass it to createClient<Database>(). */
export type Database = MergeDeep<GeneratedDatabase, Overrides>

type PublicSchema = Database['public']

/** A table or view row, with corrections applied. */
export type Row<T extends keyof (PublicSchema['Tables'] & PublicSchema['Views'])> =
  (PublicSchema['Tables'] & PublicSchema['Views'])[T] extends { Row: infer R } ? R : never

/** The insert shape of a table. */
export type Insert<T extends keyof PublicSchema['Tables']> = PublicSchema['Tables'][T]['Insert']

/** The update shape of a table. */
export type Update<T extends keyof PublicSchema['Tables']> = PublicSchema['Tables'][T]['Update']

/** The parameters of a database function. */
export type FunctionArgs<F extends keyof PublicSchema['Functions']> =
  PublicSchema['Functions'][F]['Args']

/** What a database function returns, with corrections applied. */
export type FunctionReturns<F extends keyof PublicSchema['Functions']> =
  PublicSchema['Functions'][F]['Returns']

/** A database enum, for example Enum<'order_status'>. */
export type Enum<E extends keyof PublicSchema['Enums']> = PublicSchema['Enums'][E]
