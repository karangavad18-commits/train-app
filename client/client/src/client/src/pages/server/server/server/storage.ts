import { db } from "./db";
import {
  stations,
  trains,
  type Station,
  type InsertStation,
  type Train,
  type InsertTrain,
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Stations
  getStations(): Promise<Station[]>;
  getStation(id: number): Promise<Station | undefined>;
  createStation(station: InsertStation): Promise<Station>;

  // Trains
  getTrains(): Promise<Train[]>;
  getTrain(id: number): Promise<Train | undefined>;
  createTrain(train: InsertTrain): Promise<Train>;
  updateTrain(id: number, updates: Partial<InsertTrain>): Promise<Train | undefined>;
}

export class DatabaseStorage implements IStorage {
  async getStations(): Promise<Station[]> {
    return await db.select().from(stations);
  }

  async getStation(id: number): Promise<Station | undefined> {
    const [station] = await db.select().from(stations).where(eq(stations.id, id));
    return station;
  }

  async createStation(insertStation: InsertStation): Promise<Station> {
    const [station] = await db.insert(stations).values(insertStation).returning();
    return station;
  }

  async getTrains(): Promise<Train[]> {
    return await db.select().from(trains);
  }

  async getTrain(id: number): Promise<Train | undefined> {
    const [train] = await db.select().from(trains).where(eq(trains.id, id));
    return train;
  }

  async createTrain(insertTrain: InsertTrain): Promise<Train> {
    const [train] = await db.insert(trains).values(insertTrain).returning();
    return train;
  }

  async updateTrain(id: number, updates: Partial<InsertTrain>): Promise<Train | undefined> {
    const [train] = await db
      .update(trains)
      .set(updates)
      .where(eq(trains.id, id))
      .returning();
    return train;
  }
}

export const storage = new DatabaseStorage();
