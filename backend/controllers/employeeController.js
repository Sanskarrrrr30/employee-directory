const Employee = require("../models/Employee");

// Only these fields can be set from a request
const pickFields = ({ name, role, department } = {}) => ({ name, role, department });

/**
 * Fetching all employees
 */
exports.getEmployees = async (req, res) => {
    const employees = await Employee.find();
    res.json(employees);
};

/**
 * Adding new employee
 */
exports.addEmployee = async (req, res) => {
    const employee = new Employee(pickFields(req.body));
    const savedEmployee = await employee.save();
    res.status(201).json(savedEmployee);
};

/**
 * Updating employee details
 */
exports.updateEmployee = async (req, res) => {
    const updatedEmployee = await Employee.findByIdAndUpdate(
        req.params.id,
        pickFields(req.body),
        { returnDocument: "after", runValidators: true }
    );
    if (!updatedEmployee) {
        return res.status(404).json({ message: "Employee not found" });
    }
    res.json(updatedEmployee);
};
