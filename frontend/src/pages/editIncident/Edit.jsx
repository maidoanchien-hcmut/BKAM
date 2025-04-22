import './Edit.scss';
import { useState, useEffect, use } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
const Edit = () => {
  const [assets, setAssets] = useState([]);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    Asset_ID: '',
    Description: '',
    User_ID: '',
    Status: 'Approved',
    Note: '',
  });
  const id = window.location.pathname.split('/').pop(); // Get the ID from the URL
  
  useEffect(() => {
    const fetchDropdownData = async () => {
      try {
        const id = window.location.pathname.split('/').pop(); // Get the ID from the URL
        const [assetsResponse, usersResponse, incidentResponse] = await Promise.all([
          axios.get('/api/v1/asset/all'),
          axios.get('/api/v1/user/list'), 
          axios.get(`/api/v1/incidents-maintenances/${id}`), 
        ]);
        setFormData(incidentResponse.data);
        setAssets(assetsResponse.data);
        setUsers(usersResponse.data);
      } catch (error) {
        setError(error.message);
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchDropdownData();
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(`/api/v1/incidents-maintenances/edit/${id}`, formData);
      Swal.fire({
        icon: "success",
        title: "Success",
        text: "Incident has been saved!",
      });
      //reset the form data
      setFormData({
        Asset_ID: '',
        Description: '',
        User_ID: '',
        Status: 'Approved',
        Note: '',
      });
      navigate('/incidents-maintenances');
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Error saving incident. Please try again.",
      });
    }
  }
  if (loading) {
      return <div>Loading...</div>;
  }

  if (error) {
      return <div>{error}</div>;
  }
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: type === 'checkbox' ? checked : value,
    }));
  }

  return (
    <div className='edit-incidents-maintenances-container'>
      <div className='header'>
        <h2>Edit Incident</h2>
        <div className='header-buttons'>
          <button type='submit' form='edit-incident-form' className='submit-btn'>
          Save
          </button>
        </div>
      </div>
      <div className='form-container'>
        <form id="edit-incident-form" onSubmit={handleSubmit}>
          <div className='form-grid'>
            
            <div className='form-row'>
              <label htmlFor="asset-name">Asset Name:</label>
              <select 
              name="Asset_ID" 
              id="asset-name"
              onChange={handleChange}
              required
              value={formData.Asset_ID}
              >
                {
                  assets.map((asset) => (
                    <option key={asset.Asset_ID} value={asset.Asset_ID}>
                    {asset.Asset_ID} - {asset.Asset_Name}
                    </option>
                  ))
                }
              </select>
            </div>
            
            <div className='form-row'>
              <label htmlFor="description">Incident Description: <br /> {formData.Description.length} / 500</label>
              <textarea 
              id="description" 
              name="Description" 
              rows={4} onChange={handleChange}
              maxLength={500}
              required
              value={formData.Description}
              >
              </textarea>
            </div>
            
            <div className="form-row">
              <label htmlFor="reporter">Reporter:</label>
              <select 
              id="reporter" 
              name="User_ID"
              onChange={handleChange}
              required
              value={
                formData.User_ID
              }
              >
                {
                  users.map((user) => (
                    <option key={user.User_ID} value={user.User_ID}>
                      {user.User_ID} - {user.Full_Name}
                    </option>
                  ))
                }
              </select>
            </div>

            <div className="form-row">
              <label htmlFor="status">Status:</label>
              <select 
              id="status" 
              name="Status" 
              defaultValue="Approved"
              onChange={handleChange}
              required
              value={formData.Status}
              >
                <option value="Approved">Approved</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <div className="form-row">
              <label htmlFor="note">Note: <br />{formData.Note.length} / 500</label>
              <textarea 
              id="note" 
              name="Note" 
              maxLength={500}
              rows={4}
              onChange={handleChange}
              value={formData.Note}
              ></textarea>
            </div>

          </div>
        </form>
      </div>
    </div>
  )
}
export default Edit;
