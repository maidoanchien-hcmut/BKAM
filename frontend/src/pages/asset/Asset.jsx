import './asset.scss'
import React, { useState, useEffect } from "react";
import Modal from "react-modal";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

Modal.setAppElement("#root");

const Asset = () => {
  const { id } = useParams();
  const navigate = useNavigate(); 
  const [modalIsOpen, setModalIsOpen] = useState(true);
  const [assetInfo, setAssetInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null); // State for success message
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    Asset_Name: '',
    Asset_Type_ID: '',
    Status: '',
    Purchase_Date: '',
    Warranty_Expiration: '',
    Created_By: '',
    Location_ID: '',
    Last_Modified_By: '',
  });

  useEffect(() => {
    const fetchAssetInfo = async () => {
      try {
        const response = await axios.get(`/api/v1/asset/${id}`);
        console.log("API response:", response.data); // Log the API response
        if (response.data) {
          setAssetInfo(response.data);
          setFormData({
            Asset_Name: response.data.Asset_Name,
            Asset_Type_ID: response.data.Asset_Type_ID,
            Status: response.data.Status,
            Purchase_Date: response.data.Purchase_Date.split('T')[0],
            Warranty_Expiration: response.data.Warranty_Expiration.split('T')[0],
            Created_By: response.data.Created_By,
            Location_ID: response.data.Location_ID,
            Last_Modified_By: response.data.Last_Modified_By,
          });
        } else {
          setError("No data available.");
        }
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchAssetInfo();
  }, [id]);

  const closeModal = () => {
    setModalIsOpen(false);
    setError(null);
    navigate("/assets");
  };

  const handleEdit = () => {
    setIsEditing(true);
    setError(null);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setError(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(`/api/v1/asset/${id}`, formData);
      console.log("Update response:", response.data);
      setAssetInfo(response.data);
      setIsEditing(false);
      setError(null);
      setSuccessMessage("Asset updated successfully!"); // Set success message
      setTimeout(() => {
        setSuccessMessage(null); // Clear success message after 3 seconds
      }, 3000);
    } catch (error) {
      console.error("Error updating asset:", error);
      setError(error.message);
    }
  };

  const formatDate = (dateString) => {
    const options = {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <Modal
      isOpen={modalIsOpen}
      onRequestClose={closeModal}
      contentLabel="Product Details"
      overlayClassName={`modal-overlay ${modalIsOpen ? "open" : "closed"}`}
      className={`modal-background ${modalIsOpen ? "open" : "closed"}`}
    >
      <div className="modal-content">
        <button onClick={closeModal} className="close-button">
          &times;
        </button>
        <div className="modal-header">
          <h2>Product Details</h2>
        </div>

        {loading && <p>Loading...</p>}
        {error && <p>Error: {error}</p>}
        {successMessage && <p className="success-message">{successMessage}</p>}
        {assetInfo && !isEditing && (
          <div className="asset-info-container">
            <div className="asset-info">
              <div className="asset-info-row">
                <strong>ID:</strong> <span>{assetInfo.Asset_ID}</span>
              </div>
              <div className="asset-info-row">
                <strong>Name:</strong> <span>{assetInfo.Asset_Name}</span>
              </div>
              <div className="asset-info-row">
                <strong>Type:</strong> <span>{assetInfo.Asset_Type_ID}</span>
              </div>
              <div className="asset-info-row">
                <strong>Status:</strong> <span>{assetInfo.Status}</span>
              </div>
              <div className="asset-info-row">
                <strong>Purchased Date:</strong> <span>{formatDate(assetInfo.Purchase_Date)}</span>
              </div>
              <div className="asset-info-row">
                <strong>Warranty Expiration:</strong> <span>{formatDate(assetInfo.Warranty_Expiration)}</span>
              </div>
              <div className="asset-info-row">
                <strong>Created Date:</strong> <span>{formatDate(assetInfo.Created_At)}</span>
              </div>
              <div className="asset-info-row">
                <strong>Created By:</strong> <span>{assetInfo.Created_By}</span>
              </div>
              <div className="asset-info-row">
                <strong>Location:</strong> <span>{assetInfo.Location_ID}</span>
              </div>
              <div className="asset-info-row">
                <strong>Last Modified:</strong> <span>{formatDate(assetInfo.Last_Modified)}</span>
              </div>
              <div className="asset-info-row">
                <strong>Last Modified By:</strong> <span>{assetInfo.Last_Modified_By}</span>
              </div>
            </div>
          </div>
        )}
        {isEditing && (
          <form onSubmit={handleSubmit} className="edit-form">
            <div className="form-group">
              <label htmlFor="Asset_Name">Name:</label>
              <input
                type="text"
                id="Asset_Name"
                name="Asset_Name"
                value={formData.Asset_Name}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="Asset_Type_ID">Type:</label>
              <input
                type="text"
                id="Asset_Type_ID"
                name="Asset_Type_ID"
                value={formData.Asset_Type_ID}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="Status">Status:</label>
              <input
                type="text"
                id="Status"
                name="Status"
                value={formData.Status}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="Purchase_Date">Purchased Date:</label>
              <input
                type="date"
                id="Purchase_Date"
                name="Purchase_Date"
                value={formData.Purchase_Date}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="Warranty_Expiration">Warranty Expiration:</label>
              <input
                type="date"
                id="Warranty_Expiration"
                name="Warranty_Expiration"
                value={formData.Warranty_Expiration}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="Created_By">Created By:</label>
              <input
                type="text"
                id="Created_By"
                name="Created_By"
                value={formData.Created_By}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="Location_ID">Location:</label>
              <input
                type="text"
                id="Location_ID"
                name="Location_ID"
                value={formData.Location_ID}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="Last_Modified_By">Last Modified By:</label>
              <input
                type="text"
                id="Last_Modified_By"
                name="Last_Modified_By"
                value={formData.Last_Modified_By}
                onChange={handleChange}
              />
            </div>
            <div className="button-group">
              <button type="submit" className="save-button">
                Save
              </button>
              <button type="button" onClick={handleCancel} className="cancel-button">
                Cancel
              </button>
            </div>
          </form>
        )}
        {!isEditing && (
          <button onClick={handleEdit} className="edit-button">
            <img src="/edit.svg" alt="Edit" />
            Edit
          </button>
        )}
      </div>
    </Modal>
  );
};

export default Asset;