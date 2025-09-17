const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;


app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());


const titles = ['Mr', 'Mrs', 'Ms', 'Miss', 'Dr', 'Prof'];
const unisexNames = [
    'Alex', 'Jordan', 'Taylor', 'Casey', 'Riley', 'Morgan', 'Jamie', 'Avery',
    'Quinn', 'Blake', 'Cameron', 'Dakota', 'Emery', 'Finley', 'Hayden', 'Indigo',
    'Jesse', 'Kai', 'Lane', 'Max', 'Nova', 'Ocean', 'Parker', 'River',
    'Sage', 'Tanner', 'Unity', 'Val', 'Winter', 'Zion', 'Ari', 'Bryce',
    'Charlie', 'Drew', 'Ellis', 'Frankie', 'Gray', 'Harper', 'Ivy', 'Jules',
    'Kendall', 'Logan', 'Marley', 'Nico', 'Oakley', 'Phoenix', 'Reese', 'Skyler',
    'Tatum', 'Umber', 'Vesper', 'Wren', 'Xen', 'Yael', 'Zen', 'Azure',
    'Bell', 'Cruz', 'Dani', 'Eden', 'Fern', 'Glen', 'Haven', 'Iris'
];
const lastNames = [
    'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
    'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson',
    'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson',
    'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker',
    'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores',
    'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell'
];
const countries = [
    'United States', 'Canada', 'United Kingdom', 'Australia', 'Germany', 'France',
    'Spain', 'Italy', 'Netherlands', 'Brazil', 'Mexico', 'Argentina', 'India',
    'Japan', 'South Korea', 'Philippines', 'Indonesia', 'Thailand', 'Vietnam',
    'Turkey', 'Russia', 'Poland', 'Sweden', 'Norway', 'Denmark', 'Finland'
];
const cities = [
    'New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia',
    'San Antonio', 'San Diego', 'Dallas', 'San Jose', 'Austin', 'Jacksonville',
    'Fort Worth', 'Columbus', 'Charlotte', 'San Francisco', 'Indianapolis',
    'Seattle', 'Denver', 'Washington', 'Boston', 'El Paso', 'Nashville',
    'Detroit', 'Oklahoma City', 'Portland', 'Las Vegas', 'Memphis', 'Louisville'
];
const states = [
    'California', 'Texas', 'Florida', 'New York', 'Pennsylvania', 'Illinois',
    'Ohio', 'Georgia', 'North Carolina', 'Michigan', 'New Jersey', 'Virginia',
    'Washington', 'Arizona', 'Massachusetts', 'Tennessee', 'Indiana', 'Missouri',
    'Maryland', 'Wisconsin', 'Colorado', 'Minnesota', 'South Carolina', 'Alabama'
];
const streetNames = [
    'Main St', 'Oak St', 'First St', 'Second St', 'Third St', 'Park Ave', 'Elm St',
    'Washington St', 'Maple St', 'Cedar St', 'Pine St', 'Lincoln St', 'Broadway',
    'Church St', 'Mill St', 'School St', 'High St', 'State St', 'Front St', 'King St'
];


function getRandomElement(array) {
    return array[Math.floor(Math.random() * array.length)];
}

function generateRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateRandomEmail(firstName, lastName) {
    const domains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'example.com'];
    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${getRandomElement(domains)}`;
    return email;
}

function generateRandomPhone() {
    return `(${generateRandomNumber(200, 999)}) ${generateRandomNumber(200, 999)}-${generateRandomNumber(1000, 9999)}`;
}

function generateRandomDate(startYear = 1950, endYear = 2000) {
    const start = new Date(startYear, 0, 1);
    const end = new Date(endYear, 11, 31);
    const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
    return date.toISOString();
}

function generateRandomPostcode() {
    return generateRandomNumber(10000, 99999).toString();
}

function generateRandomUser() {
    const gender = Math.random() > 0.5 ? 'male' : 'female';
    const firstName = getRandomElement(unisexNames);
    const lastName = getRandomElement(lastNames);
    const title = getRandomElement(titles);
    
    return {
        gender: gender,
        name: {
            title: title,
            first: firstName,
            last: lastName
        },
        location: {
            street: {
                number: generateRandomNumber(1, 9999),
                name: getRandomElement(streetNames)
            },
            city: getRandomElement(cities),
            state: getRandomElement(states),
            country: getRandomElement(countries),
            postcode: generateRandomPostcode()
        },
        email: generateRandomEmail(firstName, lastName),
        login: {
            uuid: generateUUID(),
            username: `${firstName.toLowerCase()}${generateRandomNumber(100, 999)}`,
            password: 'password123',
            salt: generateRandomString(8),
            md5: generateRandomString(32),
            sha1: generateRandomString(40),
            sha256: generateRandomString(64)
        },
        dob: {
            date: generateRandomDate(),
            age: generateRandomNumber(18, 80)
        },
        registered: {
            date: generateRandomDate(2010, 2023),
            age: generateRandomNumber(1, 15)
        },
        phone: generateRandomPhone(),
        cell: generateRandomPhone(),
        id: {
            name: 'SSN',
            value: `${generateRandomNumber(100, 999)}-${generateRandomNumber(10, 99)}-${generateRandomNumber(1000, 9999)}`
        },
        picture: {
            large: `https://randomuser.me/api/portraits/${gender === 'male' ? 'men' : 'women'}/${generateRandomNumber(1, 99)}.jpg`,
            medium: `https://randomuser.me/api/portraits/med/${gender === 'male' ? 'men' : 'women'}/${generateRandomNumber(1, 99)}.jpg`,
            thumbnail: `https://randomuser.me/api/portraits/thumb/${gender === 'male' ? 'men' : 'women'}/${generateRandomNumber(1, 99)}.jpg`
        },
        nat: getRandomElement(['US', 'CA', 'GB', 'AU', 'DE', 'FR', 'ES', 'IT', 'BR', 'MX'])
    };
}

function generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;
        const v = c == 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

function generateRandomString(length) {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}


app.get('/api/users', (req, res) => {
    try {
        const results = parseInt(req.query.results) || 1;
        const maxResults = 1000;
        
        // Limit the number of results
        const numResults = Math.min(Math.max(1, results), maxResults);
        
        const users = [];
        for (let i = 0; i < numResults; i++) {
            users.push(generateRandomUser());
        }
        
        const response = {
            results: users,
            info: {
                seed: generateRandomString(16),
                results: numResults,
                page: 1,
                version: '1.4'
            }
        };
        
        res.json(response);
    } catch (error) {
        console.error('Error generating users:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});


app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


app.get('/health', (req, res) => {
    res.json({ status: 'OK', message: 'Random User API is running' });
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});


app.use((req, res) => {
    res.status(404).json({ error: 'Endpoint not found' });
});

app.listen(PORT, () => {
    console.log(`Random User API server running on http://localhost:${PORT}`);
    console.log(`API endpoint: http://localhost:${PORT}/api/users?results=10`);
});

module.exports = app;