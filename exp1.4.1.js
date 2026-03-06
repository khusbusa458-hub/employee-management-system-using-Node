const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let employees = [
  { name: "Alice", id: "E101" },
  { name: "Bob", id: "E102" },
  { name: "Charlie", id: "E103" }
];

function showMenu() {
  console.log("\n===== Employee Management System =====");
  console.log("1. Add Employee");
  console.log("2. List Employees");
  console.log("3. Remove Employee");
  console.log("4. Exit");

  rl.question("Enter your choice: ", (choice) => {
    handleChoice(choice.trim());
  });
}

function handleChoice(choice) {
  switch (choice) {
    case "1":
      addEmployee();
      break;
    case "2":
      listEmployees();
      break;
    case "3":
      removeEmployee();
      break;
    case "4":
      console.log("Exiting program...");
      rl.close();
      break;
    default:
      console.log("Invalid choice. Please try again.");
      showMenu();
  }
}

function addEmployee() {
  rl.question("Enter employee name: ", (name) => {
    name = name.trim();

    if (name === "") {
      console.log("Employee name cannot be empty.");
      return showMenu();
    }

    rl.question("Enter employee ID: ", (id) => {
      id = id.trim();

      if (id === "") {
        console.log("Employee ID cannot be empty.");
        return showMenu();
      }

      const exists = employees.some((emp) => emp.id === id);
      if (exists) {
        console.log("Employee ID already exists. Please use a unique ID.");
      } else {
        employees.push({ name, id });
        console.log(`Employee ${name} (ID: ${id}) added successfully.`);
      }

      showMenu();
    });
  });
}

function listEmployees() {
  console.log("\n----- Employee List -----");

  if (employees.length === 0) {
    console.log("No employees found.");
  } else {
    employees.forEach((emp, index) => {
      console.log(`${index + 1}. Name: ${emp.name}, ID: ${emp.id}`);
    });
  }

  showMenu();
}

function removeEmployee() {
  rl.question("Enter employee ID to remove: ", (id) => {
    id = id.trim();

    const index = employees.findIndex((emp) => emp.id === id);

    if (index !== -1) {
      const removedEmployee = employees.splice(index, 1);
      console.log(`Employee ${removedEmployee[0].name} removed successfully.`);
    } else {
      console.log("Employee not found.");
    }

    showMenu();
  });
}

showMenu();