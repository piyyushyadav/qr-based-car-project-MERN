const testDashboardFlow = async () => {
  try {
    console.log('0. Registering user once...');
    const email = 'test' + Date.now() + '@example.com';
    const pwd = 'password123';
    await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Test User', email, password: pwd })
    });

    console.log('1. Logging in user...');
    const loginRes = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: email,
        password: pwd
      })
    });
    
    const loginData = await loginRes.json();
    console.log('Status:', loginRes.status);
    console.log('Login Response:', loginData);
    const token = loginData.token;

    console.log('\n2. Fetching dashboard (vehicles)...');
    const vehicleRes = await fetch('http://localhost:5000/api/vehicle/my', {
      headers: { Authorization: `Bearer ${token}` }
    });
    
    const vehicleData = await vehicleRes.json();
    console.log('Status:', vehicleRes.status);
    console.log('Vehicles:', vehicleData);
    
    console.log('\n3. Creating vehicle...');
    const createRes = await fetch('http://localhost:5000/api/vehicle/create', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}` 
      },
      body: JSON.stringify({
        color: 'red',
        model: 'sedan',
        plateNumber: 'TST-123'
      })
    });
    const createData = await createRes.json();
    console.log('Status:', createRes.status);
    console.log('Vehicle Created:', createData);

    console.log('\n4. Fetching dashboard (vehicles) again...');
    const vehicleRes2 = await fetch('http://localhost:5000/api/vehicle/my', {
      headers: { Authorization: `Bearer ${token}` }
    });
    const vehicleData2 = await vehicleRes2.json();
    console.log('Status:', vehicleRes2.status);
    console.log('Vehicles:', vehicleData2);
    
  } catch (error) {
    console.error('Error:', error);
  }
};

testDashboardFlow();
