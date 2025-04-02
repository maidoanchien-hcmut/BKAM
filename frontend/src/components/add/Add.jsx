import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Add.scss";

const Add = () => {
    const [formData, setFormData] = useState({
        Asset_Name: "",
        Asset_Type_ID: "",
        Vendor_ID: "",
        Location_ID: "",
        Purchase_Date: "",
        Warranty_Expiration: "",
        Status: "In Use",
        Created_At: new Date().toISOString().slice(0, 19).replace("T", " "),
        Created_By: "Admin",
    });

    const [assetTypes, setAssetTypes] = useState([]);
    const [vendors, setVendors] = useState([]);
    const [locations, setLocations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDropdownData = async () => {
            try {
                const [assetTypeRes, vendorRes, locationRes] = await Promise.all([
                    axios.get("/api/v1/asset-type/all"),
                    axios.get("/api/v1/vendor/all"),
                    axios.get("/api/v1/location/all"),
                ]);
                setAssetTypes(assetTypeRes.data);
                setVendors(vendorRes.data);
                setLocations(locationRes.data);
            } catch (err) {
                setError("Failed to fetch dropdown data. Please try again.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchDropdownData();
    }, []);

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
            const { Created_At, ...payload } = formData;

            const response = await axios.post("/api/v1/asset/", payload);
            console.log("Asset added successfully:", response.data);
            alert("Asset added successfully!");
            setFormData({
                Asset_Name: "",
                Asset_Type_ID: "",
                Vendor_ID: "",
                Location_ID: "",
                Purchase_Date: "",
                Warranty_Expiration: "",
                Status: "In Use",
                Created_At: new Date().toISOString().slice(0, 19).replace("T", " "),
                Created_By: "Admin",
            });
        } catch (error) {
            console.error("Error adding asset:", error);
            alert("Failed to add asset. Please try again.");
        }
    };

    const handleSaveDraft = () => {
        localStorage.setItem("assetDraft", JSON.stringify(formData));
        alert("Draft saved successfully!");
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div className="add-asset-container">
            <div className="header">
                <h2>THÊM MỚI TÀI SẢN</h2>
                <div className="header-buttons">
                    <button type="button" onClick={handleSaveDraft} className="save-draft-btn">
                        LƯU BẢN NHÁP
                    </button>
                    <button type="submit" form="add-asset-form" className="submit-btn">
                        THÊM
                    </button>
                </div>
            </div>

            <div className="form-section">
                <h3>THÔNG TIN TÀI SẢN</h3>
                <div className="form-content">
                    <form id="add-asset-form" onSubmit={handleSubmit}>
                        <div className="form-left">
                            <div className="form-group">
                                <label>TÊN TÀI SẢN</label>
                                <input
                                    type="text"
                                    name="Asset_Name"
                                    value={formData.Asset_Name}
                                    onChange={handleChange}
                                    maxLength={255}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>LOẠI TÀI SẢN</label>
                                <select
                                    name="Asset_Type_ID"
                                    value={formData.Asset_Type_ID}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Chọn loại tài sản</option>
                                    {assetTypes.map((type) => (
                                        <option key={type.Asset_Type_ID} value={type.Asset_Type_ID}>
                                            {type.Asset_Type_Name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label>SỐ LƯỢNG</label>
                                <input type="text" value="1" disabled />
                            </div>

                            <div className="form-group">
                                <label>ĐƠN GIÁ</label>
                                <input type="text" placeholder="VNĐ" />
                            </div>

                            <div className="form-group">
                                <label>MÔ TẢ</label>
                                <input type="text" />
                            </div>
                        </div>

                        <div className="form-right">
                            <div className="form-group">
                                <label>SỐ SERIAL</label>
                                <input type="text" />
                            </div>

                            <div className="form-group">
                                <label>NHÀ CUNG CẤP</label>
                                <select
                                    name="Vendor_ID"
                                    value={formData.Vendor_ID}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Chọn nhà cung cấp</option>
                                    {vendors.map((vendor) => (
                                        <option key={vendor.Vendor_ID} value={vendor.Vendor_ID}>
                                            {vendor.Vendor_Name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label>NGÀY MUA</label>
                                <input
                                    type="datetime-local"
                                    name="Purchase_Date"
                                    value={formData.Purchase_Date}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>NGÀY HẾT HẠN</label>
                                <input
                                    type="datetime-local"
                                    name="Warranty_Expiration"
                                    value={formData.Warranty_Expiration}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>VỊ TRÍ HIỆN TẠI</label>
                                <select
                                    name="Location_ID"
                                    value={formData.Location_ID}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Chọn vị trí</option>
                                    {locations.map((location) => (
                                        <option
                                            key={location.Location_ID}
                                            value={location.Location_ID}
                                        >
                                            {location.Location_Name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label>TÌNH TRẠNG</label>
                                <select
                                    name="Status"
                                    value={formData.Status}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="In Use">Đang sử dụng</option>
                                    <option value="In Repair">Đang sửa chữa</option>
                                    <option value="Decommissioned">Thanh lý</option>
                                    <option value="In Storage">Lưu kho</option>
                                    <option value="Expired">Hết hạn</option>
                                </select>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Add;
