
import "dotenv/config";
import bcrypt from "bcrypt";
import { prisma } from "../config/db.js";

async function createSuperAdmin() {
  try {
    const { SUPERADMIN_NAME, SUPERADMIN_EMAIL, SUPERADMIN_PASSWORD } =
      process.env;

    if (!SUPERADMIN_NAME || !SUPERADMIN_EMAIL || !SUPERADMIN_PASSWORD) {
      throw new Error("Super Admin environment variables are missing");
    }

    const hashedPassword = await bcrypt.hash(
      SUPERADMIN_PASSWORD,
      12
    );

    const existingAdmin = await prisma.admin.findUnique({
      where: {
        email: SUPERADMIN_EMAIL
      }
    });

    if (existingAdmin) {
      console.log("Super Admin already exists!");
      return;
    }

    const admin = await prisma.admin.create({
      data: {
        name: SUPERADMIN_NAME,
        email: SUPERADMIN_EMAIL,
        password: hashedPassword
      }
    });

    console.log("Super Admin created successfully!");
    console.log("Admin email:", admin.email);

  } catch (error) {
    console.error("Error:", error.message);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

createSuperAdmin();
