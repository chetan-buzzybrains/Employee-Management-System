import { prisma } from '../config/db.js'

export const addEmployee = async (req, res) => {
    try {
        // CHANGED: Added employeeCode
        const { name, email, designation, phone, employeeCode } = req.body

        // CHANGED: employeeCode is now mandatory
        if (!name || !email || !designation || !phone || !employeeCode) {
            return res.status(400).json({
                success: false,
                message: "All fields are mandatory"
            })
        }

        // Existing phone-number validation
        if (!/^[0-9]{10}$/.test(String(phone).trim())) {
            return res.status(400).json({
                success: false,
                message: "Phone number must contain exactly 10 digits"
            })
        }

        // NEW: Create employee with employeeCode
        const employee = await prisma.employee.create({
            data: {
                name: name.trim(),
                email: email.trim().toLowerCase(),
                designation: designation.trim(),
                phone: String(phone).trim(),
                employeeCode: employeeCode.trim().toUpperCase()
            }
        })

        return res.status(201).json({
            success: true,
            message: "Employee created successfully",
            employee
        })

    } catch (error) {

        // CHANGED: Handles duplicate email OR employeeCode
        if (error.code === "P2002") {
            return res.status(409).json({
                success: false,
                message: "Employee with this email or employee code already exists"
            })
        }

        console.error("Add employee error:", error)

        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        })
    }
}


// NEW: Fetch all employees from MySQL
export const getEmployees = async (req, res) => {
    try {
        const employees = await prisma.employee.findMany({
            orderBy: {
                createdAt: "desc"
            }
        });

        return res.status(200).json({
            success: true,
            count: employees.length,
            employees
        });

    } catch (error) {
        console.error("Get employees error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch employees"
        });
    }
};