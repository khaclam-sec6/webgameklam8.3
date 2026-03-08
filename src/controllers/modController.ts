import { Request, Response } from "express";
import { Mod } from "../models/Mod.js";
import { Comment } from "../models/Comment.js";
import { User } from "../models/User.js";

export const getMods = async (req: Request, res: Response) => {
  try {
    const { category, search, featured, sort, type, platform } = req.query;
    let query: any = {};

    if (category && category !== "Tất cả") query.category = category;
    if (type) query.type = type;
    if (platform) query.platform = platform;
    if (featured) query.isFeatured = true;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { gameName: { $regex: search, $options: "i" } },
      ];
    }

    let sortQuery: any = { createdAt: -1 };
    if (sort === "downloads") sortQuery = { downloads: -1 };
    if (sort === "views") sortQuery = { views: -1 };
    if (sort === "oldest") sortQuery = { createdAt: 1 };
    if (sort === "price_asc") sortQuery = { price: 1 };
    if (sort === "price_desc") sortQuery = { price: -1 };

    const mods = await (Mod as any).find(query).sort(sortQuery).populate("author", "username");
    res.json(mods);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const getModById = async (req: Request, res: Response) => {
  try {
    const mod = await (Mod as any).findById(req.params.id).populate("author", "username");
    if (!mod) {
      return res.status(404).json({ message: "Mod not found" });
    }
    
    // Increment views
    mod.views += 1;
    await mod.save();
    
    res.json(mod);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const createMod = async (req: any, res: Response) => {
  try {
    const modData = { ...req.body, author: req.user.id };
    const mod = await (Mod as any).create(modData);
    res.status(201).json(mod);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const updateMod = async (req: any, res: Response) => {
  try {
    let mod = await (Mod as any).findById(req.params.id);
    if (!mod) return res.status(404).json({ message: "Mod not found" });

    // Check ownership or admin
    if (mod.author.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized" });
    }

    mod = await (Mod as any).findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(mod);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const deleteMod = async (req: any, res: Response) => {
  try {
    const mod = await (Mod as any).findById(req.params.id);
    if (!mod) return res.status(404).json({ message: "Mod not found" });

    if (mod.author.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized" });
    }

    await (Mod as any).findByIdAndDelete(req.params.id);
    res.json({ message: "Mod deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Comment Controllers
export const getComments = async (req: Request, res: Response) => {
  try {
    const comments = await (Comment as any).find({ mod: req.params.modId })
      .sort({ createdAt: -1 })
      .populate("author", "username avatar");
    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const addComment = async (req: any, res: Response) => {
  try {
    const { content } = req.body;
    const comment = await (Comment as any).create({
      content,
      author: req.user.id,
      mod: req.params.modId
    });
    
    const populatedComment = await (comment as any).populate("author", "username avatar");
    res.status(201).json(populatedComment);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const deleteComment = async (req: any, res: Response) => {
  try {
    const comment = await (Comment as any).findById(req.params.commentId);
    if (!comment) return res.status(404).json({ message: "Comment not found" });

    // Check ownership or admin
    if (comment.author.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized" });
    }

    await (Comment as any).findByIdAndDelete(req.params.commentId);
    res.json({ message: "Comment deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const rateMod = async (req: any, res: Response) => {
  try {
    const { rating } = req.body;
    const userId = req.user.id;
    const modId = req.params.id;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Invalid rating" });
    }

    const mod = await (Mod as any).findById(modId);
    if (!mod) {
      return res.status(404).json({ message: "Mod not found" });
    }

    // Check if user already rated
    const existingRatingIndex = mod.ratings.findIndex(
      (r: any) => r.userId.toString() === userId
    );

    if (existingRatingIndex !== -1) {
      // Update existing rating
      mod.ratings[existingRatingIndex].rating = rating;
    } else {
      // Add new rating
      mod.ratings.push({ userId, rating });
    }

    // Calculate average rating
    const totalRating = mod.ratings.reduce((acc: number, r: any) => acc + r.rating, 0);
    mod.rating = totalRating / mod.ratings.length;

    await mod.save();
    res.json({ rating: mod.rating, ratingsCount: mod.ratings.length });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const incrementDownloads = async (req: any, res: Response) => {
  try {
    const mod = await (Mod as any).findById(req.params.id);
    if (!mod) {
      return res.status(404).json({ message: "Mod not found" });
    }

    mod.downloads += 1;
    await mod.save();

    // If user is logged in, record download history
    if (req.user) {
      const user = await (User as any).findById(req.user.id);
      if (user && !user.downloadedMods.includes(mod._id)) {
        user.downloadedMods.push(mod._id);
        await user.save();
      }
    }

    res.json({ downloads: mod.downloads });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
