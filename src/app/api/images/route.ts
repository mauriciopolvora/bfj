import fs from "node:fs";
import path from "node:path";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const THUMBNAIL_PATTERNS = ["_thumb", "_mini", "_x_thumb", "_y_thumb"];
const REMOVE_LEADING_SLASH_REGEX = /^\//;

export function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const folderPath = searchParams.get("folder");

  if (!folderPath) {
    return NextResponse.json(
      { error: "Folder path is required" },
      { status: 400 }
    );
  }

  try {
    // Extract just the folder ID (e.g., "1" from "/1")
    const folderId = folderPath.replace(REMOVE_LEADING_SLASH_REGEX, "");

    // Construct the full path to the images directory
    const publicDir = path.join(process.cwd(), "public");
    const fullPath = path.join(publicDir, folderId, "images");

    // Check if the path exists and is a directory
    if (!fs.existsSync(fullPath)) {
      return NextResponse.json({ error: "Folder not found" }, { status: 404 });
    }

    const stats = fs.statSync(fullPath);
    if (!stats.isDirectory()) {
      return NextResponse.json(
        { error: "Path is not a directory" },
        { status: 400 }
      );
    }

    // Read all files from the folder
    const files = fs.readdirSync(fullPath);

    // Filter for main images (not thumbnails, mini variants, etc.)
    const imageFiles = files
      .filter((file) => {
        // Only include jpg files
        if (!file.toLowerCase().endsWith(".jpg")) {
          return false;
        }

        // Exclude thumbnail and mini variants
        for (const pattern of THUMBNAIL_PATTERNS) {
          if (file.includes(pattern)) {
            return false;
          }
        }

        return true;
      })
      .sort(); // Sort alphabetically

    // Create URLs for the images (using folder ID)
    const imageUrls = imageFiles.map((file) => `/${folderId}/images/${file}`);

    return NextResponse.json({ images: imageUrls });
  } catch {
    return NextResponse.json(
      { error: "Failed to read images" },
      { status: 500 }
    );
  }
}
