namespace emp.db;


entity Employees {
key EmpID : String(10);
Name : String(50);
Department : String(30);
Role : String(30);
Email : String(100);
}


entity Departments {
key DeptID : String(5);
DeptName : String(40);
}