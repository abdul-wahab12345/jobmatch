import request from "supertest";
import app from "../app.js";
import { Role } from "../constants/roles.js"

describe("Auth endpoints", () => {
    const testUser = {
        name: "Abdul",
        email: "email@gmail.com",
        phone: "0987654322",
        role: Role.CANDIDATE,
        password: "Wahab@1234"
    };

    const registerEndpoint = "/api/auth/register";
    const loginEndpoint = "/api/auth/login";
    const currentUserEndpoint = "/api/auth/me";

    describe(`POST ${registerEndpoint}`, () => {



        it("Should create user and return 201 status and have token in body", async () => {
            const response = await request(app).post(registerEndpoint).send(testUser);

            expect(response.status).toBe(201);
            expect(response.body).toHaveProperty("token");
            expect(response.body.email).toBe(testUser.email);
            expect(response.body).not.toHaveProperty("password");
        });

        it("Should not register duplicate email and should reject", async () => {

            const response = await request(app).post(registerEndpoint).send(testUser);
            expect(response.status).not.toBe(201);
            expect(response.body).toHaveProperty("message");

        });

    });


    //login endpoints

    describe(`POST ${loginEndpoint}`, () => {

        it("Should login user and return 200 status and have token in body", async () => {
            const response = await request(app).post(loginEndpoint).send(testUser);

            expect(response.status).toBe(200);
            expect(response.body).toHaveProperty("token");
            expect(response.body.email).toBe(testUser.email);
            expect(response.body).not.toHaveProperty("password");
        });

        it("Should not login with invalid password and should reject", async () => {

            const response = await request(app).post(loginEndpoint).send({ email: testUser.email, password: "wahab123" });
            expect(response.status).not.toBe(200);
            expect(response.body).toHaveProperty("message");

        });

    });



    //currentUser endpoints

    describe(`GET ${currentUserEndpoint}`, () => {
        let token: string;
        beforeAll(async () => {
            const response = await request(app).post(loginEndpoint).send(testUser);
            token = response.body.token;
        });


        it("Should get current user and return 200 status", async () => {
            const response = await request(app).get(currentUserEndpoint).set("Authorization", `Bearer ${token}`);

            expect(response.status).toBe(200);
            expect(response.body.email).toBe(testUser.email);
            expect(response.body).not.toHaveProperty("password");
        });

        it("Should reject request with no token", async () => {

            const response = await request(app).get(currentUserEndpoint);
            expect(response.status).toBe(401);
            expect(response.body).toHaveProperty("message");

        });

        it("Should reject request with invalid token", async () => {

            const response = await request(app).get(currentUserEndpoint).set("Authorization", `Bearer ${token + "invalid"}`);
            expect(response.status).toBe(401);
            expect(response.body).toHaveProperty("message");

        });

    });

});