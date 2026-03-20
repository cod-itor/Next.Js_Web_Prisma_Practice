import { PrismaClient } from "../src/app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";
const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

const userData = [
    {
        name: "Rector",
        email: "Rector@gmail.com"
    },
    {
        name: "Jmol",
        email: "Jmol@gmail.com"
    },
    {
        name: "Bron",
        email: "Bron@gmail.com"
    }
]

async function addUser() {

    for(const u of userData){
        await prisma.users.create({data:u})
    }
    
}

addUser();