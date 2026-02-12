async function getData() {
    const response = await fetch('http://localhost/api/student-list.php');
    const data = await response.json();
    return data;
}

async function submitData(username, password) {
    const data = {
        username: 'admin',
        password: 'admin123'
    };

    const response = await fetch('http://localhost/api/login.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });

    const resData = await response.json();
    return resData;
}

async function fetchFileByUsername() {
    const users = await getData();

    const user = users[0]; // admin from your data

    const response = await fetch(
        `http://localhost/api/${user.username}.php`
    );

    const file = await response.text();
    console.log(file);
}
