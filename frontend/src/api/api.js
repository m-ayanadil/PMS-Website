const BASE_URL = "http://127.0.0.1:8000/api/";


export const registerUser = async (formdata) => {
    const response = await fetch(`${BASE_URL}register/`, {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(formdata)
    })
    const data = await response.json()
    return data;
}

export const verifyOTP = async (formData) => {
    const response = await fetch(`${BASE_URL}verify-otp/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
    });

    const data = await response.json();
    return data;
};


export const loginUser = async (formdata) => {
    const response = await fetch(`${BASE_URL}login/`, {
        method: "POST",
        headers: {
            "Content-Type": 'application/json',
        },
        body: JSON.stringify(formdata)
    });

    const data = await response.json();
    return data;
}


export const getProperties = async () => {
    const response = await fetch(`${BASE_URL}properties/`)
    const data = await response.json()
    return data;
}


export const getProperty = async (id) => {
    const response = await fetch(`${BASE_URL}properties/${id}/`)
    const data = await response.json()
    return data;
}

export const addProperty = async (formData) => {
    const accessToken = localStorage.getItem("access");

    const response = await fetch(`${BASE_URL}properties/create/`, {
        method: "POST",
        headers: {
            Authorization: `Bearer ${accessToken}`,
        },
        body: formData,
    });

    const text = await response.text(); // 🔥 IMPORTANT (NOT JSON)

    console.log("STATUS:", response.status);
    console.log("RAW RESPONSE:", text); // 👈 yahan real error milega

    let data;
    try {
        data = JSON.parse(text);
    } catch (e) {
        data = text;
    }

    if (!response.ok) {
        throw new Error(typeof data === "string" ? data : JSON.stringify(data));
    }

    return data;
};

export const updateProperty = async (id, formData) => {
    const accessToken = localStorage.getItem("access");

    const response = await fetch(`${BASE_URL}properties/update/${id}/`, {
        method: "PUT",
        headers: {
            Authorization: `Bearer ${accessToken}`,
        },
        body: formData,
    });

    const data = await response.json();
    return data;
};


export const deleteProperty = async (id) => {
    const accessToken = localStorage.getItem('access')
    const response = await fetch(`${BASE_URL}properties/delete/${id}/`, {
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${accessToken}`
        }
    })
    return response.ok;
}