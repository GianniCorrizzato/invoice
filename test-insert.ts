import { registerClient, getClients } from './src/data/clients';

async function testInsert() {
  console.log('Testing registerClient server function...');
  
  const testData = {
    name: 'Junie Test Client',
    email: `junie-${Date.now()}@test.com`,
    address: '456 Tech Avenue'
  };

  try {
    // We call it as if it was on the server side, but since it's a server fn it might have different behavior when called from script
    // However, the handler part is what we want to test.
    // registerClient is a server function. When called directly in Node it might work if Prisma is available.
    
    // Actually, registerClient handler takes { data }
    const result = await (registerClient as any).handler({ data: testData });
    
    console.log('Insert result:', result);
    
    const clients = await (getClients as any).handler();
    const found = clients.find((c: any) => c.email === testData.email);
    
    if (found) {
      console.log('Verification SUCCESS: Client found in database.');
    } else {
      console.log('Verification FAILED: Client NOT found in database.');
    }
  } catch (error) {
    console.error('Test failed:', error);
  }
}

testInsert();
