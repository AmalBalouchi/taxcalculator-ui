const BASE_URL = 'https://localhost:7131/';
const API_URL = `${BASE_URL}api/TaxCalculator/CalculateTax`;

export async function CalculateTax(request) {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(request),
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
}