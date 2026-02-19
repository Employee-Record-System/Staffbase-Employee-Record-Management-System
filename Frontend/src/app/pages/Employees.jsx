import { useEffect, useState } from "react";
import {
    getEmployees,
    createEmployee
} from "../../api/employees";

export default function Employees() {
    const [employees, setEmployees] = useState([]);
    const [page, setPage] = useState(0);
    const [stats, setStats] = useState({ totalElements: 0, totalPages: 0, last: false });
    const [search, setSearch] = useState("");
    const [department, setDepartment] = useState("");
    const [form, setForm] = useState({
        name: "",
        email: "",
        department: "",
        jobTitle: "",
        status: "Active"
    });

    useEffect(() => {
        loadEmployees();
    }, [page, search, department]);

    const loadEmployees = async () => {
        try {
            const response = await getEmployees(page, 10, search, department);
            setEmployees(response.data.data.content);
            setStats({
                totalElements: response.data.data.totalElements,
                totalPages: response.data.data.totalPages,
                last: response.data.data.last
            });
        } catch (error) {
            console.error("Failed to load employees", error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createEmployee(form);
            setForm({ name: "", email: "", department: "", jobTitle: "", status: "Active" });
            loadEmployees();
        } catch (error) {
            console.error("Failed to create employee", error);
        }
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Employees ({stats.totalElements})</h1>

            {}
            <div className="flex gap-4 mb-6">
                <input
                    className="border p-2 rounded flex-1"
                    placeholder="Search by name..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <input
                    className="border p-2 rounded w-48"
                    placeholder="Filter by Department..."
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                />
            </div>

            {}
            <form onSubmit={handleSubmit} className="mb-6 grid grid-cols-5 gap-2 bg-gray-50 p-4 rounded shadow">
                <input className="border p-2 rounded" placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                <input className="border p-2 rounded" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                <input className="border p-2 rounded" placeholder="Department" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} required />
                <input className="border p-2 rounded" placeholder="Job Title" value={form.jobTitle} onChange={(e) => setForm({ ...form, jobTitle: e.target.value })} required />
                <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Add New</button>
            </form>

            <div className="bg-white rounded shadow text-sm">
                <div className="grid grid-cols-4 font-bold p-3 border-b bg-gray-100">
                    <div>Name</div>
                    <div>Department</div>
                    <div>Email</div>
                    <div>Job Title</div>
                </div>
                {employees.map((e) => (
                    <div key={e.id} className="grid grid-cols-4 p-3 border-b hover:bg-gray-50">
                        <div>{e.firstName} {e.lastName}</div>
                        <div><span className="bg-gray-200 px-2 py-1 rounded text-xs">{e.departmentName}</span></div>
                        <div>{e.email}</div>
                        <div>{e.jobTitle}</div>
                    </div>
                ))}
                {employees.length === 0 && <div className="p-4 text-center text-gray-500">No employees found.</div>}
            </div>

            {}
            <div className="flex justify-between items-center mt-4">
                <button
                    disabled={page === 0}
                    onClick={() => setPage(p => p - 1)}
                    className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
                >
                    Previous
                </button>
                <span>Page {page + 1} of {stats.totalPages || 1}</span>
                <button
                    disabled={stats.last}
                    onClick={() => setPage(p => p + 1)}
                    className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
                >
                    Next
                </button>
            </div>
        </div>
    );
}


