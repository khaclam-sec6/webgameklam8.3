import { Request, Response } from "express";
import { Settings } from "../models/Settings.js";

export const getSettings = async (req: Request, res: Response) => {
  try {
    const settings = await (Settings as any).find({});
    const settingsMap = settings.reduce((acc: any, s: any) => {
      acc[s.key] = s.value;
      return acc;
    }, {});
    res.json(settingsMap);
  } catch (error) {
    res.status(500).json({ message: "Error fetching settings" });
  }
};

export const updateSetting = async (req: Request, res: Response) => {
  const { key, value } = req.body;
  try {
    const setting = await (Settings as any).findOneAndUpdate(
      { key },
      { value },
      { upsert: true, new: true }
    );
    res.json(setting);
  } catch (error) {
    res.status(500).json({ message: "Error updating setting" });
  }
};
