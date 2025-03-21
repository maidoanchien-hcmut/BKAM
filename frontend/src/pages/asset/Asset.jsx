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

  useEffect(() => {
    const fetchAssetInfo = async () => {
      try {
        const response = await axios.get(`/api/v1/asset/${id}`);
        console.log("API response:", response.data); // Log the API response
        if (response.data) {
          setAssetInfo(response.data);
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
    navigate("/assets");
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
        {assetInfo && (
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
      </div>
    </Modal>
  );
};

export default Asset;
