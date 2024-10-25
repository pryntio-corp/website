import { createId } from '@paralleldrive/cuid2';

import { bigserial, pgEnum, pgTable, text, varchar } from "drizzle-orm/pg-core";

export const enum_company_type = pgEnum("company_type", ['company_pf', 'company_pj'])

export const company = pgTable("company", {
  id: bigserial('id', {mode: 'bigint'}).primaryKey(),
  id_public: text("id_public").$defaultFn(() => createId()),
  social_name: varchar("social_name").notNull(),
  brand_name: varchar("brand_name"),
  cpfcnpj: varchar("cpfcnpj").unique(),
  type: enum_company_type(),

})