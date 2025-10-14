import React, { useState, useEffect } from "react";



function CustomersPage() {
  const BASE_URL = "http://127.0.0.1:5000/api";

  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ first_name: "", last_name: "", email: "" });

  
  async function loadCustomers() {
    const res = await fetch(`${BASE_URL}/customers?page=${page}&search=${search}`);
    const data = await res.json();
    setCustomers(data.data);
  }

  useEffect(() => {
    loadCustomers();
  }, [page, search]);

 
  async function handleAdd() {
    await fetch(`${BASE_URL}/customers`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        store_id: 1,
        first_name: form.first_name,
        last_name: form.last_name,
        email: form.email,
        address_id: 1,
        active: 1
      })
    });
    setForm({ first_name: "", last_name: "", email: "" });
    loadCustomers();
  }

  async function handleEdit(c) {
    await fetch(`${BASE_URL}/customers/${c.customer_id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        first_name: c.first_name,
        last_name: c.last_name,
        email: c.email,
        active: c.active
      })
    });
    loadCustomers();
  }

  
  async function handleDelete(id) {
    if (!window.confirm("Delete this customer?")) return;
    await fetch(`${BASE_URL}/customer/${id}`, { method: "DELETE" });
    loadCustomers();
  }

  
  async function handleSelect(id) {
    const res = await fetch(`${BASE_URL}/customers/${id}`);
    const data = await res.json();
    setSelected(data);
  }

 
  async function handleReturn(rentalId) {
    await fetch(`${BASE_URL}/rentals/${rentalId}/return`, { method: "PUT" });
    alert("Rental returned!");
    if (selected) handleSelect(selected.customer.customer_id);
  }

  return (
    <div>
      <h1>Customers</h1>
      <input placeholder="Search..." onChange={(e) => setSearch(e.target.value)} />

      <h3>Add Customer</h3>
      <input
        placeholder="First Name"
        value={form.first_name}
        onChange={(e) => setForm({ ...form, first_name: e.target.value })}
      />
      <input
        placeholder="Last Name"
        value={form.last_name}
        onChange={(e) => setForm({ ...form, last_name: e.target.value })}
      />
      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <button onClick={handleAdd}>Add</button>

      <table>
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Email</th><th>Active</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((c) => (
            <tr key={c.customer_id}>
              <td>{c.customer_id}</td>
              <td>{c.first_name} {c.last_name}</td>
              <td>{c.email}</td>
              <td>{c.active ? "Yes" : "No"}</td>
              <td>
                <button onClick={() => handleSelect(c.customer_id)}>View</button>
                <button onClick={() => handleEdit(c)}>Edit</button>
                <button onClick={() => handleDelete(c.customer_id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div>
        <button onClick={() => setPage(p => p - 1)} disabled={page === 1}>Prev</button>
        <span> Page {page} </span>
        <button onClick={() => setPage(p => p + 1)}>Next</button>
      </div>

      {selected && (
        <div style={{ marginTop: "20px" }}>
          <h2>{selected.customer?.first_name}’s Rentals</h2>
          <ul>
            {selected.rentals.map((r) => (
              <li key={r.rental_id}>
                {r.title} — {r.rental_date}
                {r.return_date ? (
                  <span> Returned. </span>
                ) : (
                  <button onClick={() => handleReturn(r.rental_id)}>Mark Returned</button>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default CustomersPage;
