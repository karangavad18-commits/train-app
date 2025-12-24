import { pgTable, text, serial, integer, timestamp, boolean, doublePrecision } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Stations
export const stations = pgTable("stations", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  code: text("code").notNull().unique(), // e.g., NYP, BOS
  lat: doublePrecision("lat").notNull(),
  lng: doublePrecision("lng").notNull(),
  city: text("city").notNull(),
});

// Trains
export const trains = pgTable("trains", {
  id: serial("id").primaryKey(),
  trainNumber: text("train_number").notNull().unique(),
  name: text("name").notNull(), // e.g., "Acela Express"
  sourceStationId: integer("source_station_id").notNull(),
  destStationId: integer("dest_station_id").notNull(),
  currentStationId: integer("current_station_id"), // Null if between stations
  status: text("status").notNull().default("SCHEDULED"), // SCHEDULED, ON_TIME, DELAYED, ARRIVED, CANCELLED
  nextStationId: integer("next_station_id"),
  estimatedArrival: timestamp("estimated_arrival"),
  speed: integer("speed").default(0), // km/h
});

// Relations and Schemas
export const insertStationSchema = createInsertSchema(stations).omit({ id: true });
export const insertTrainSchema = createInsertSchema(trains).omit({ id: true });

export type Station = typeof stations.$inferSelect;
export type InsertStation = z.infer<typeof insertStationSchema>;
export type Train = typeof trains.$inferSelect;
export type InsertTrain = z.infer<typeof insertTrainSchema>;

export type TrainWithStations = Train & {
  sourceStation?: Station;
  destStation?: Station;
  currentStation?: Station;
  nextStation?: Station;
};
