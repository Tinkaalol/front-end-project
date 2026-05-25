const API = "http://localhost:3001";


export const getCategories = async () => {
  const res = await fetch(`${API}/categories`);
  return res.json();
};


export const addCategory = async (data) => {
  const res = await fetch(`${API}/categories`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  return res.json();
};


export const deleteCategory = async (id) => {
  const res = await fetch(`${API}/categories/${id}`, {
    method: "DELETE"
  });

  return res.json();
};


export const updateCategory = async (id, data) => {
  const res = await fetch(`${API}/categories/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  return res.json();
};

export const getCountries = async () => {
  const res = await fetch(`${API}/countries`);
  return res.json();
};