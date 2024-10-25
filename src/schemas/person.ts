import { bigserial, date, pgTable, text, varchar } from "drizzle-orm/pg-core";
import { users } from "./auth";

export const persons = pgTable("persons", {
  id: bigserial("id", {mode: "bigint"}).primaryKey(),
  id_public: text("id_public").$defaultFn(() => crypto.randomUUID()),
  firstname: varchar("firstname"),
  lastname: varchar("lastname"),
  cpf: varchar("cpf").unique(),
  birthday: date("birthday", {mode: 'string'}),
  gender: varchar('gender'),
  user_id: text('user_id').notNull().references(() => users.id, {onDelete: 'cascade'})
})