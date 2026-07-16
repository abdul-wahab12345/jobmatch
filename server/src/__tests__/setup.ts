import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import dotenv from "dotenv";


let mongoServer: MongoMemoryServer;

beforeAll(async () => {
    dotenv.config({ path: ".env.test", override: true });
    mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    await mongoose.connect(uri);
});

// afterEach(async () => {
//     const collections = mongoose.connection.collections;
//     for (const key in collections) {
//         await collections[key].deleteMany({});
//     }
// });

afterAll(async () => {
    await mongoose.disconnect();
    mongoServer.stop()
});