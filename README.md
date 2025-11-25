<!-- # EquipmentForm

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 16.2.16.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.
"# equipment-registration"  -->


# Equipment Registration Form – Angular Task

This project is submitted as part of the Angular Developer evaluation for Navachis IT Solutions.

---

##  Project Objective
To develop an Equipment Registration Form using **Angular Reactive Forms**, demonstrating:
- Form validation
- Error handling
- User-friendly notifications
- Code quality with Angular best practices

---

##  Tech Stack
- Angular
- TypeScript
- Bootstrap / SCSS for styling
- LocalStorage for temporary data storage

---

##  Features Implemented
✔ Fully functional reactive form  
✔ Field-level validation with descriptive error messages  
✔ Prevents form submission until form is valid  
✔ User success confirmation popup  
✔ Ability to reset, export, and clear data  
✔ All required fields implemented as per instructions  

---

## Form Fields Included
- Equipment Name
- Model
- Serial Number
- Manufacturer
- Purchase Date
- Warranty (months)
- Department
- Location
- Price
- Condition
- Notes

_All validation rules such as required fields, min/max validation, pattern checks, etc., are applied._

---

## Data Handling
Newly registered equipment data is stored in **LocalStorage**, allowing persistent view until cleared manually.

---

## How to Run
```bash
npm install
ng serve -o

"# equipment-registration" 
