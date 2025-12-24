import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Stations
  app.get(api.stations.list.path, async (req, res) => {
    const stations = await storage.getStations();
    res.json(stations);
  });

  app.get(api.stations.get.path, async (req, res) => {
    const station = await storage.getStation(Number(req.params.id));
    if (!station) {
      return res.status(404).json({ message: "Station not found" });
    }
    res.json(station);
  });

  // Trains
  app.get(api.trains.list.path, async (req, res) => {
    const trains = await storage.getTrains();
    res.json(trains);
  });

  app.get(api.trains.get.path, async (req, res) => {
    const train = await storage.getTrain(Number(req.params.id));
