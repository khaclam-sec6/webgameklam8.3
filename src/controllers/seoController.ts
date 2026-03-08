import { Request, Response } from "express";
import { Mod } from "../models/Mod.js";

export const getSitemap = async (req: Request, res: Response) => {
  try {
    const mods = await (Mod as any).find({}).select("_id updatedAt");
    const baseUrl = "https://ais-dev-y34g4eqp5geznsr5axgrto-541724540069.asia-southeast1.run.app";

    let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${baseUrl}/mods</loc>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>`;

    mods.forEach((mod: any) => {
      sitemap += `
  <url>
    <loc>${baseUrl}/mods/${mod._id}</loc>
    <lastmod>${new Date(mod.updatedAt).toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>`;
    });

    sitemap += "\n</urlset>";

    res.header("Content-Type", "application/xml");
    res.send(sitemap);
  } catch (error) {
    res.status(500).send("Error generating sitemap");
  }
};
