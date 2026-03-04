import { useState, useContext } from "react";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";

function CreateProduct() {
  const { token } = useContext(AuthContext);

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    image_url: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/products/", form, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Product Created");
    } catch (err) {
      alert("Only admin allowed");
    }
  };

  return (
    <div>
      <h2>Create Product</h2>

      <form onSubmit={handleSubmit}>
        <input placeholder="Name" onChange={(e) => setForm({...form, name: e.target.value})} /><br/><br/>
        <input placeholder="Description" onChange={(e) => setForm({...form, description: e.target.value})} /><br/><br/>
        <input placeholder="Price" type="number" onChange={(e) => setForm({...form, price: e.target.value})} /><br/><br/>
        <input placeholder="Image URL" onChange={(e) => setForm({...form, image_url: e.target.value})} /><br/><br/>

        <button type="submit">Create</button>
      </form>
    </div>
  );
}

export default CreateProduct;