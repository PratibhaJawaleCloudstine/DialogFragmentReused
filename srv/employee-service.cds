using emp.db as db;


service EmployeeService {
entity Employees as projection on db.Employees;
entity Departments as projection on db.Departments;
}