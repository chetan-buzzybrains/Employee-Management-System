
import { prisma } from "../config/db.js";

// Add a new asset
export const addAsset = async (req, res) => {
    try {
        const { name } = req.body;

        // Validate asset name
        if (typeof name !== "string" || !name.trim()) {
            return res.status(400).json({
                success: false,
                message: "Asset name is required"
            });
        }

        // Save asset in MySQL
        const asset = await prisma.asset.create({
            data: {
                name: name.trim()
            }
        });

        // NEW: Send success response after saving
        return res.status(201).json({
            success: true,
            message: "Asset added successfully",
            asset
        });

    }catch (error) {

    // NEW: Handle duplicate asset names
    if (error.code === "P2002") {
        return res.status(409).json({
            success: false,
            message: "This asset name already exists"
        });
    }

    console.error("Add asset error:", error);

    return res.status(500).json({
        success: false,
        message: "Unable to add asset"
    });
}
};


// Fetch all assets
export const getAssets = async (req, res) => {
    try {
        const assets = await prisma.asset.findMany({
            orderBy: {
                createdAt: "desc"
            }
        });

        return res.status(200).json({
            success: true,
            count: assets.length,
            assets
        });

    } catch (error) {
        console.error("Get assets error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch assets"
        });
    }
};
