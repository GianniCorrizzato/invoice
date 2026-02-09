import { prisma } from './src/lib/prisma';

async function main() {
  console.log('Testing client creation...');
  
  const testEmail = `test-${Date.now()}@example.com`;
  
  try {
    const newClient = await prisma.client.create({
      data: {
        name: 'Test Client',
        email: testEmail,
        address: '123 Test St',
      },
    });
    
    console.log('Client created successfully:');
    console.log(JSON.stringify(newClient, null, 2));
    
    const count = await prisma.client.count();
    console.log(`Total clients in database: ${count}`);
    
  } catch (error) {
    console.error('Error creating client:', error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
