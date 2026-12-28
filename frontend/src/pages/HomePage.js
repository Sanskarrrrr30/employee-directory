import React, { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import EmployeeList from "../components/EmployeeList";
import EmployeeForm from "../components/EmployeeForm";
import {
    fetchEmployees,
    createEmployee,
    editEmployee
} from "../services/employeeService";

/** 
 * HomePage component to display the home page 
 * It displays the employee directory, search bar, employee form and employee list
 */

const HomePage = () => {
    // State to store employees
    const [employees, setEmployees] = useState([]);
    // State to store search term
    const [searchTerm, setSearchTerm] = useState("");
    // State to store selected employee
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    // State to store the message shown when a request fails
    const [error, setError] = useState("");

    // Function to load employees
    const loadEmployees = async () => {
    try {
        const res = await fetchEmployees();
        setEmployees(res.data);
        setError("");
    } catch {
        setError("Could not load employees. Is the backend running?");
    }
    };

    // Effect to load employees
    useEffect(() => {
        loadEmployees();
    }, []);

    // Function to handle form submission
    const handleSubmit = async (data) => {
    try {
        if (data._id) {
            await editEmployee(data._id, data);
        } else {
            await createEmployee(data);
        }
    } catch (err) {
        setError(err.response?.data?.message || "Could not save. Please try again.");
        return false;
    }
    setSelectedEmployee(null);
    loadEmployees();
    return true;
    };

    // Function to filter employees
    const filteredEmployees = employees.filter(
    (emp) =>
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.department.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-8">
            <div className="max-w-5xl mx-auto space-y-8">


            <h1 className="text-3xl font-semibold text-center">
                Employee Directory
            </h1>

            <div className="bg-white p-6 rounded-xl shadow">
                <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            </div>
    
            <div className="bg-white p-6 rounded-xl shadow">
                <EmployeeForm
                selectedEmployee={selectedEmployee}
                onSubmit={handleSubmit}
                onCancel={() => setSelectedEmployee(null)}
                />
            </div>
    
            {error && (
                <p role="alert" className="bg-red-50 text-red-700 p-4 rounded-lg">
                    {error}
                </p>
            )}

            <EmployeeList
                employees={filteredEmployees}
                onEdit={setSelectedEmployee}
            />
    
            </div>
        </div>
        );
    
};

export default HomePage;
