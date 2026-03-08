import { Response } from "express";
import { User } from "../models/User.js";
import bcrypt from "bcryptjs";

export const getProfile = async (req: any, res: Response) => {
  try {
    const user = await (User as any).findById(req.user.id)
      .select("-password")
      .populate({
        path: "downloadedMods",
        populate: { path: "author", select: "username" }
      });
    
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

export const changePassword = async (req: any, res: Response) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await (User as any).findById(req.user.id);
    
    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Mật khẩu hiện tại không đúng" });
    }

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();

    res.json({ message: "Đổi mật khẩu thành công" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
