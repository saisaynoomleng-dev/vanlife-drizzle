import { relations } from 'drizzle-orm';
import * as t from 'drizzle-orm/pg-core';

export const vanType = t.pgEnum('vanType', ['SIMPLE', 'LUXURY', 'RUGGED']);
export const rentalStatus = t.pgEnum('rentalStatus', [
  'PENDING',
  'ACTIVE',
  'COMPLETED',
  'CANCELLED',
]);
export const invoiceStatus = t.pgEnum('invoiceStatus', [
  'PAID',
  'UNPAID',
  'REFUNDED',
]);

export const createdAt = t
  .timestamp('created_at', { withTimezone: true })
  .notNull()
  .defaultNow();

export const updatedAt = t
  .timestamp('updated_at', { withTimezone: true })
  .notNull()
  .defaultNow()
  .$onUpdate(() => new Date());

export const UserTable = t.pgTable('users', {
  id: t.uuid('id').defaultRandom().primaryKey(),
  clerkUserId: t.varchar('clerk_user_id', { length: 255 }).notNull().unique(),
  firstName: t.varchar('first_name', { length: 255 }).notNull(),
  lastName: t.varchar('last_name', { length: 255 }).notNull(),
  email: t.varchar('email', { length: 255 }).notNull().unique(),
  stripeCustomerId: t.varchar('stripe_customer_id', { length: 255 }),
  createdAt,
  updatedAt,
});

export const AddressTable = t.pgTable('addresses', {
  id: t.uuid('id').primaryKey().defaultRandom(),
  userId: t
    .uuid('user_id')
    .references(() => UserTable.id)
    .notNull(),
  line1: t.text('line_1').notNull(),
  line2: t.text('line_2'),
  city: t.varchar('city', { length: 255 }).notNull(),
  state: t.varchar('state', { length: 255 }).notNull(),
  country: t.varchar('country', { length: 255 }).notNull(),
  createdAt,
  updatedAt,
});

export const VanTable = t.pgTable('vans', {
  id: t.uuid('id').primaryKey().defaultRandom(),
  name: t.varchar('name', { length: 255 }).notNull().unique(),
  pricePerDay: t.integer('price_per_day').notNull(),
  body: t.text('body').notNull(),
  imageURL: t.text('image_url').notNull().default('https://placehold.co/400'),
  type: vanType('type').notNull(),
  createdAt,
  updatedAt,
});

export const RentalTable = t.pgTable('rentals', {
  id: t.uuid('id').primaryKey().defaultRandom(),
  userId: t
    .uuid('user_id')
    .references(() => UserTable.id)
    .notNull(),
  vanId: t
    .uuid('van_id')
    .references(() => VanTable.id)
    .notNull(),
  startDate: t.date().notNull(),
  endDate: t.date().notNull(),
  status: rentalStatus('status').notNull(),
  createdAt,
  updatedAt,
});

export const ReviewTable = t.pgTable('reviews', {
  id: t.uuid('id').primaryKey().defaultRandom(),
  userId: t
    .uuid('user_id')
    .references(() => UserTable.id)
    .notNull(),
  vanId: t
    .uuid('van_id')
    .references(() => VanTable.id)
    .notNull(),
  rentalId: t
    .uuid('rental_id')
    .references(() => RentalTable.id)
    .notNull(),
  rating: t.integer('rating').notNull().default(1),
  title: t.varchar('title', { length: 255 }).notNull(),
  body: t.text('body').notNull(),
  createdAt,
  updatedAt,
});

export const InvoiceTable = t.pgTable('invoices', {
  id: t.uuid('id').primaryKey().defaultRandom(),
  userId: t
    .uuid('user_id')
    .references(() => UserTable.id)
    .notNull(),
  rentalId: t
    .uuid('rental_id')
    .references(() => RentalTable.id)
    .notNull()
    .unique(),
  subTotal: t.integer('sub_total').notNull(),
  tax: t.integer('tax').notNull(),
  total: t.integer('total').notNull(),
  stripePaymentIntentId: t
    .varchar('stripe_payment_intent_id', { length: 255 })
    .notNull(),
  status: invoiceStatus('status').notNull(),
  createdAt,
  updatedAt,
});

// Relations
export const UserTableRelations = relations(UserTable, ({ many }) => ({
  rentals: many(RentalTable),
  addresses: many(AddressTable),
  reviews: many(ReviewTable),
  invoices: many(InvoiceTable),
}));

export const AddressTableRelations = relations(AddressTable, ({ one }) => ({
  user: one(UserTable, {
    fields: [AddressTable.userId],
    references: [UserTable.id],
  }),
}));

export const VanTableRelations = relations(VanTable, ({ many }) => ({
  rentals: many(RentalTable),
  reviews: many(ReviewTable),
}));

export const RentalTableRelations = relations(RentalTable, ({ one }) => ({
  user: one(UserTable, {
    fields: [RentalTable.userId],
    references: [UserTable.id],
  }),
  van: one(VanTable, {
    fields: [RentalTable.vanId],
    references: [VanTable.id],
  }),
  invoice: one(InvoiceTable, {
    fields: [RentalTable.id],
    references: [InvoiceTable.rentalId],
  }),
}));

export const InvoiceTableRelations = relations(InvoiceTable, ({ one }) => ({
  rental: one(RentalTable, {
    fields: [InvoiceTable.rentalId],
    references: [RentalTable.id],
  }),
  user: one(UserTable, {
    fields: [InvoiceTable.userId],
    references: [UserTable.id],
  }),
}));
