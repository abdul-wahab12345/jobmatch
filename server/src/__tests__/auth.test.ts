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

    describe("POST /api/auth/register", () => {

        const registerEndpoint = "/api/auth/register";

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
});