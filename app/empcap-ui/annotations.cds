using EmployeeService as service from '../../srv/employee-service';

annotate service.Employees with @(
    UI: {
        lineItem: [
            { type: #Text, value: 'EmpID', label: 'Employee ID' },
            { type: #Text, value: 'Name', label: 'Name' },
            { type: #Text, value: 'Department', label: 'Department' },
            { type: #Text, value: 'Role', label: 'Role' },
            { type: #Text, value: 'Email', label: 'Email' }
        ]
    }
);

annotate service.Departments with @(
    UI: {
        lineItem: [
            { type: #Text, value: 'DeptID', label: 'Department ID' },
            { type: #Text, value: 'DeptName', label: 'Department Name' }
        ]
    }
);
