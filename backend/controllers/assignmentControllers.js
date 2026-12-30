
import { prisma } from "../config/db.js";

// Fetch all existing employee-asset assignments
export const getAssignments = async (req, res) => {
    try {
        const assignments = await prisma.asset.findMany({
            where: {
                assignedEmployeeId: {
                    not: null
                }
            },
            include: {
                assignedEmployee: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        employeeCode: true,
                        designation: true
                    }
                }
            },
            orderBy: {
                createdAt: "desc"
            }
        });

        return res.status(200).json({
            success: true,
            count: assignments.length,
            assignments
        });

    } catch (error) {
        console.error("Fetch assignments error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch assignments"
        });
    }
};


// CHANGED: Assign one asset to one employee
export const assignAsset = async (req, res) => {
    try {
        const employeeId = Number(req.body.employeeId);
        const assetId = Number(req.body.assetId);

        // Validate IDs
        if (
            !Number.isInteger(employeeId) ||
            employeeId <= 0 ||
            !Number.isInteger(assetId) ||
            assetId <= 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid employee ID and asset ID are required"
            });
        }

        // Transaction: validate and assign safely
        const assignment = await prisma.$transaction(async (tx) => {

            // Check whether employee exists
            const employee = await tx.employee.findUnique({
                where: {
                    id: employeeId
                }
            });

            if (!employee) {
                const error = new Error("Employee not found");
                error.statusCode = 404;
                throw error;
            }

            // Check whether employee already has an asset
            const existingEmployeeAssignment =
                await tx.asset.findFirst({
                    where: {
                        assignedEmployeeId: employeeId
                    }
                });

            if (existingEmployeeAssignment) {
                const error = new Error(
                    "This employee already has an assigned asset"
                );
                error.statusCode = 409;
                throw error;
            }

            // Check whether asset exists
            const asset = await tx.asset.findUnique({
                where: {
                    id: assetId
                }
            });

            if (!asset) {
                const error = new Error("Asset not found");
                error.statusCode = 404;
                throw error;
            }

            // Check whether asset is already assigned
            if (asset.assignedEmployeeId !== null) {
                const error = new Error(
                    "This asset is already assigned"
                );
                error.statusCode = 409;
                throw error;
            }

            // Assign employee ID to asset
            const updatedAsset = await tx.asset.update({
                where: {
                    id: assetId
                },
                data: {
                    assignedEmployeeId: employeeId
                },
                include: {
                    assignedEmployee: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                            employeeCode: true
                        }
                    }
                }
            });

            return updatedAsset;
        });

        return res.status(201).json({
            success: true,
            message: "Asset assigned successfully",
            assignment
        });

    } catch (error) {

        if (error.statusCode) {
            return res.status(error.statusCode).json({
                success: false,
                message: error.message
            });
        }

        // Unique constraint protection
        if (error.code === "P2002") {
            return res.status(409).json({
                success: false,
                message: "Employee or asset is already assigned"
            });
        }

        console.error("Assign asset error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to assign asset"
        });
    }
};
