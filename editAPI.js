function addDataToAPI(url, data, callback) {
    fetch(url,
        {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(data)
        }
    )

    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok ');
        }

        return response.json();
    })

    .then(result => {
        callback(null, result);
    })

    .catch(error => {
        callback(error, null);
    });
}

function handleAddDataResponse(error, result) {
    if (error) {
        console.error('Error adding data:', error);
    } else {
        console.log('Data added successfully:', result);
    }
}

const apiUrl = 'https://68d39c74214be68f8c667b92.mockapi.io/api/v1/School';

const newData = {
    name: 'Ki',
    price: 10000,
};

addDataToAPI(apiUrl, newData, handleAddDataResponse);