import { prisma } from './src/lib/prisma';

async function main() {
  console.log('Seeding 10 test clients...');

  const clients = [
    { name: 'Alice Johnson', email: 'alice@example.com', address: '123 Maple St' },
    { name: 'Bob Smith', email: 'bob@example.com', address: '456 Oak Ave' },
    { name: 'Charlie Brown', email: 'charlie@example.com', address: '789 Pine Rd' },
    { name: 'Diana Prince', email: 'diana@example.com', address: '101 Amazon Way' },
    { name: 'Edward Norton', email: 'edward@example.com', address: '202 Fight Club Blvd' },
    { name: 'Fiona Gallagher', email: 'fiona@example.com', address: '303 South Side' },
    { name: 'George Miller', email: 'george@example.com', address: '404 Fury Rd' },
    { name: 'Hannah Abbott', email: 'hannah@example.com', address: '505 Hufflepuff House' },
    { name: 'Ian McKellen', email: 'ian@example.com', address: '606 Wizard St' },
    { name: 'Jane Doe', email: 'jane@example.com', address: '707 Unknown Ln' },
  ];

  try {
    for (const client of clients) {
      const created = await prisma.client.upsert({
        where: { email: client.email },
        update: {},
        create: client,
      });
      console.log(`Created/Verified client: ${created.name} (${created.email})`);
    }

    const count = await prisma.client.count();
    console.log(`\nTotal clients in database: ${count}`);

  } catch (error) {
    console.error('Error seeding clients:', error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
