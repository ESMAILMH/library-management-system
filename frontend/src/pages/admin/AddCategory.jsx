import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { Server_URL } from "../../utils/config";
import { showErrorToast, showSuccessToast } from "../../utils/toasthelper";

export default function AddCategory() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [categories, setCategories] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState("");
  const authToken = localStorage.getItem("authToken");

  const fetchCategories = async () => {
    try {
      const response = await axios.get(Server_URL + "categories/");
      setCategories(response.data.categories || []);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const onSubmit = async (data) => {
    try {
      const url = Server_URL + "categories/add";
      const response = await axios.post(url, data, {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      showSuccessToast(response.data.message);
      reset();
      fetchCategories();
    } catch (error) {
      showErrorToast(error.response?.data?.message || "فشل إضافة التصنيف");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("متأكد من حذف هذا التصنيف؟")) return;
    try {
      const url = Server_URL + "categories/delete/" + id;
      const response = await axios.delete(url, {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      showSuccessToast(response.data.message);
      fetchCategories();
    } catch (error) {
      showErrorToast(error.response?.data?.message || "فشل حذف التصنيف");
    }
  };

  const startEdit = (cat) => {
    setEditingId(cat._id);
    setEditValue(cat.name);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValue("");
  };

  const saveEdit = async (id) => {
    try {
      const url = Server_URL + "categories/update/" + id;
      const response = await axios.put(url, { name: editValue }, {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      showSuccessToast(response.data.message);
      cancelEdit();
      fetchCategories();
    } catch (error) {
      showErrorToast(error.response?.data?.message || "فشل تحديث التصنيف");
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">➕ إضافة تصنيف جديد</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="p-4 shadow-sm bg-light rounded mb-4">
        <div className="mb-3">
          <label className="form-label">اسم التصنيف</label>
          <input
            type="text"
            className="form-control"
            {...register("name", { required: "اسم التصنيف مطلوب" })}
          />
          {errors.name && <small className="text-danger">{errors.name.message}</small>}
        </div>
        <button type="submit" className="btn btn-primary w-100">إضافة</button>
      </form>

      <h3 className="mb-3">📋 التصنيفات الحالية</h3>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>الاسم</th>
            <th style={{ width: "180px" }}>إجراءات</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((cat) => (
            <tr key={cat._id}>
              <td>
                {editingId === cat._id ? (
                  <input
                    type="text"
                    className="form-control"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                  />
                ) : (
                  cat.name
                )}
              </td>
              <td>
                {editingId === cat._id ? (
                  <>
                    <button className="btn btn-success btn-sm me-2" onClick={() => saveEdit(cat._id)}>حفظ</button>
                    <button className="btn btn-secondary btn-sm" onClick={cancelEdit}>إلغاء</button>
                  </>
                ) : (
                  <>
                    <button className="btn btn-warning btn-sm me-2" onClick={() => startEdit(cat)}>تعديل</button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(cat._id)}>حذف</button>
                  </>
                )}
              </td>
            </tr>
          ))}
          {categories.length === 0 && (
            <tr><td colSpan="2" className="text-center text-muted">لا توجد تصنيفات بعد</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}