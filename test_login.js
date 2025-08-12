// Test script to verify login functionality
const API_BASE_URL = 'http://127.0.0.1:8000/api';

async function testLogin() {
    try {
        console.log('Testing login with default user...');
        
        const response = await fetch(`${API_BASE_URL}/auth/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                username: 'testuser',
                password: 'testpassword123'
            }),
        });
        
        console.log('Response status:', response.status);
        console.log('Response headers:', response.headers);
        
        if (!response.ok) {
            const errorText = await response.text();
            console.error('Login failed:', errorText);
            return;
        }
        
        const data = await response.json();
        console.log('Login successful:', data);
        
        // Test getting user info
        console.log('\nTesting getCurrentUser...');
        const userResponse = await fetch(`${API_BASE_URL}/users/me/`, {
            headers: {
                'Authorization': `Token ${data.token}`,
            },
        });
        
        if (userResponse.ok) {
            const userData = await userResponse.json();
            console.log('User info:', userData);
        } else {
            console.error('Failed to get user info:', await userResponse.text());
        }
        
    } catch (error) {
        console.error('Test failed:', error);
    }
}

// Run the test
testLogin(); 