# ClassBookingPlusStudentPortal

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 12.0.2.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The app will automatically reload if you change any of the source files.

## Running without the backend

`npm run start:mock` starts the app together with a local API built on [json-server](https://www.npmjs.com/package/json-server). Open `http://localhost:4200/` and log in with `student@test.com` / `Test@1234`.

- `npm run mock:api` starts only the API, on `http://localhost:3100`. Use it when `ng serve` is already running.
- Data is saved in `mock-server/db.json` and can be browsed at `http://localhost:3100/db/db` (or one collection, such as `/db/users`).
- To start again with fresh data and dates, stop the API, run `npm run mock:reset`, then start it again.
- The password reset code is always `12345`. Email verification links are printed in the API console and added to the in-app notifications.
- Payments use an offline form. A card ending in `0002` (`4000 0000 0000 0002`) is declined.

To use a real backend again, change `apiUrl` and set `mockPayments` to `false` in `src/environments/environment.ts`.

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
