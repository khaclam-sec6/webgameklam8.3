import { Request, Response } from "express";
import { User } from "../models/User.js";
import { Mod } from "../models/Mod.js";
import { Order } from "../models/Order.js";
import { News } from "../models/News.js";

export const getDashboardStats = async (req: Request, res: Response) => {
  try {
    const totalUsers = await (User as any).countDocuments();
    const totalMods = await (Mod as any).countDocuments();
    const totalOrders = await (Order as any).countDocuments();
    const totalNews = await (News as any).countDocuments();
    
    const mods = await (Mod as any).find();
    const totalDownloads = mods.reduce((acc: number, mod: any) => acc + (mod.downloads || 0), 0);
    
    const orders = await (Order as any).find({ status: "completed" });
    const totalRevenue = orders.reduce((acc: number, order: any) => acc + (order.totalAmount || 0), 0);

    const recentMods = await (Mod as any).find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate("author", "username");
      
    const recentUsers = await (User as any).find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select("-password");

    const recentOrders = await (Order as any).find()
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      stats: {
        totalUsers,
        totalMods,
        totalDownloads,
        totalViews: mods.reduce((acc: number, mod: any) => acc + (mod.views || 0), 0),
        totalOrders,
        totalRevenue,
        totalNews
      },
      recentMods,
      recentUsers,
      recentOrders
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// User Management
export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await (User as any).find().select("-password").sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const user = await (User as any).findByIdAndUpdate(req.params.id, req.body, { new: true }).select("-password");
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    await (User as any).findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Order Management
export const getAllOrders = async (req: Request, res: Response) => {
  try {
    const orders = await (Order as any).find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const updateOrder = async (req: Request, res: Response) => {
  try {
    const order = await (Order as any).findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const deleteOrder = async (req: Request, res: Response) => {
  try {
    await (Order as any).findByIdAndDelete(req.params.id);
    res.json({ message: "Order deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// News Management
export const getAllNews = async (req: Request, res: Response) => {
  try {
    const news = await (News as any).find().sort({ createdAt: -1 });
    res.json(news);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const createNews = async (req: Request, res: Response) => {
  try {
    const news = await (News as any).create(req.body);
    res.status(201).json(news);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const updateNews = async (req: Request, res: Response) => {
  try {
    const news = await (News as any).findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(news);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const deleteNews = async (req: Request, res: Response) => {
  try {
    await (News as any).findByIdAndDelete(req.params.id);
    res.json({ message: "News deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
