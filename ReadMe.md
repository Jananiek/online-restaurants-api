# Food delivery through restaurants API 🛡️

This is a rest API repository to perform queries related to food delivery through restaurants.
## Build With
This project is build with Node.js, PostgreSQL.
Other specific libraries used:
- class-validator : Object validations [Read more here](https://github.com/typestack/class-validator)
- class-transformer : Transform plain object to some instance of class and versa [Read more here](https://github.com/typestack/class-transformer)
- moment 
-  typeorm : ORM that can run in NodeJS [Read more here](https://typeorm.io/)
-  typeorm-seeding : Seed test data into the DB [Read more here](https://www.npmjs.com/package/typeorm-seeding)
- winston : For logging purposes [Read more here](https://www.npmjs.com/package/winston)
## Development

We use `node` version `14.9.0`

```
nvm install 14.9.0
```

```
nvm use 14.9.0
```

The first time, you will need to run

```
yarn
```

Then just start the server with

```
yarn run start
```

It uses nodemon for livereloading :peace-fingers:

## Setting up Dev

### Project setup

- clone the `jananie-wathsala--senior-software-engineer-backend-shared-services-24Aug2022` repo.
- install the dependencies.
- run `cp .env.example .env`.
- configure database credentials with yours in ` .env` file
- run `yarn run start`.

### Database seed

- make sure postgres DB is up and running
- run `yarn schema:sync` to create & sync all tables in database
- after syncing run `yarn migration:run` to seed data

````

**Example error**

```json
{
 "success": false,
 "data": {
   "errorMessage": "Missing User ID"
 },
 "error": {
   "message": "Missing User ID"
 }
}
````

**Example Success**

```json
{
  "success": true,
  "data": {},
  "message": null
}
```
# Api Reference
- After running the project go to `(http://localhost:8000/v1/api/apidoc)` to view API documentation

# Database
- Used PostgreSQL along with TypeORM as ORM.

# FAQ
