const apiUrl = 'https://68d39c74214be68f8c667b92.mockapi.io/api/v1/School';

function fetchDataFromAPI(callback) {
    //Giả sử đây là URL API
    const apiUrl = 'https://68d39c74214be68f8c667b92.mockapi.io/api/v1/School';

    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            //Gọi callback và truyền dữ liệu nhận được từ API vào
            callback(null, data);
        })
        .catch(error => {
            //Nếu có lỗi, gọi callback với thông báo lỗi
            callback(error, null);
        });
}

function addProduct(productData, callback) {
    fetch(apiUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(productData)
    })
    .then(response => response.json())
    .then(data => {
        callback(null, data);
    })
    .catch(error => {
        callback(error, null);
    });
}

function editProduct(id, productData, callback) {
    fetch(`${apiUrl}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(productData)
    })
    .then(response => response.json())
    .then(data => {
        callback(null, data);
    })
    .catch(error => {
        callback(error, null);
    });
}

function deleteProduct(id, callback) {
    fetch(`${apiUrl}/${id}`, {
        method: 'DELETE'
    })
    .then(response => response.json())
    .then(data => {
        callback(null, data);
    })
    .catch(error => {
        callback(error, null);
    });
}

//Hàm callback để xử lý dữ liệu nhận được từ API
function handleAPIData(error, data) {
    if(error) {
        console.log('Đã xảy ra lỗi khi lấy dữ liệu từ API: ', error);
    } else {
        SchoolTableBody = document.getElementById('SchoolTableBody');
        SchoolTableBody.innerHTML = ''; // Clear existing content
        data.forEach(school => {
            const row = `<tr>
                            <td>${school.id}</td>
                            <td>${school.name}</td>
                            <td>${school.image ? `<img src="${school.image}" alt="${school.name}" width="50">` : 'No Image'}</td>
                            <td>${school.price}</td>
                            <td>
                                <button onclick="handleEdit(${school.id})">Sửa</button>
                                <button onclick="handleDelete(${school.id})">Xóa</button>
                            </td>
                         </tr>`
            SchoolTableBody.innerHTML += row;             
        })
    }
}
// Hàm xử lý khi nhấn nút Xóa
function handleDelete(id) {
    if (confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
        deleteProduct(id, function(error, result) {
            if (error) {
                console.error('Lỗi khi xóa sản phẩm:', error);
                alert('Có lỗi xảy ra khi xóa sản phẩm!');
            } else {
                alert('Đã xóa sản phẩm thành công!');
                fetchDataFromAPI(handleAPIData);
            }
        });
    }
}

// Hàm xử lý khi nhấn nút Sửa
function handleEdit(id) {
    // Tìm sản phẩm trong bảng
    const row = document.querySelector(`tr td:first-child[textContent="${id}"]`).parentElement;
    const name = row.children[1].textContent;
    const price = row.children[3].textContent;
    const imageCell = row.children[2];
    const image = imageCell.querySelector('img') ? imageCell.querySelector('img').src : '';

    // Điền thông tin vào form
    document.getElementById('editId').value = id;
    document.getElementById('editName').value = name;
    document.getElementById('editPrice').value = price;
    document.getElementById('editImage').value = image;

    // Hiển thị form
    document.getElementById('editFormPopup').style.display = 'block';
}


// Xử lý sự kiện submit form thêm sản phẩm
document.getElementById('addProductForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const productData = {
        name: document.getElementById('name').value,
        price: Number(document.getElementById('price').value),
        image: document.getElementById('image').value
    };

    addProduct(productData, function(error, result) {
        if (error) {
            console.error('Lỗi khi thêm sản phẩm:', error);
            alert('Có lỗi xảy ra khi thêm sản phẩm!');
        } else {
            console.log('Sản phẩm đã được thêm:', result);
            alert('Thêm sản phẩm thành công!');
            
            // Ẩn form
            document.getElementById('addFormPopup').style.display = 'none';
            
            // Reset form
            document.getElementById('addProductForm').reset();
            
            // Cập nhật lại bảng
            fetchDataFromAPI(handleAPIData);
        }
    });
});

// Xử lý sự kiện submit form chỉnh sửa
document.getElementById('editProductForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const id = document.getElementById('editId').value;
    const productData = {
        name: document.getElementById('editName').value,
        price: Number(document.getElementById('editPrice').value),
        image: document.getElementById('editImage').value
    };

    editProduct(id, productData, function(error, result) {
        if (error) {
            console.error('Lỗi khi sửa sản phẩm:', error);
            alert('Có lỗi xảy ra khi sửa sản phẩm!');
        } else {
            console.log('Sản phẩm đã được sửa:', result);
            alert('Sửa sản phẩm thành công!');
            
            // Ẩn form
            document.getElementById('editFormPopup').style.display = 'none';
            
            // Cập nhật lại bảng
            fetchDataFromAPI(handleAPIData);
        }
    });
});

// Load dữ liệu ban đầu
fetchDataFromAPI(handleAPIData);