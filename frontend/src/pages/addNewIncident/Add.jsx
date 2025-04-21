import './Add.scss';
import { useState, useEffect, use } from 'react';
import axios from 'axios';

const Add = () => {
  const [assets, setAssets] = useState([]);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    Asset_ID: '',
    Description: '',
    User_ID: '',
    Status: 'Approved',
    Note: '',
  });
  
  useEffect(() => {
    const fetchDropdownData = async () => {
      try {
        const [assetsResponse, usersResponse] = await Promise.all([
          axios.get('/api/v1/asset/all'), // Adjust the endpoint as needed
          axios.get('/api/v1/user/list'), // Adjust the endpoint as needed
        ]);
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
      const response = await axios.post('/api/v1/incidents-maintenances/create', formData);
      // Optionally, you can reset the form or redirect the user
      alert("Asset added successfully!");
    } catch (error) {
      console.error('Error adding incident:', error);
      alert("Asset added successfully!");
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
    <div className='add-incidents-maintenances-container'>
      <div className='header'>
        <h2>Add New Incident</h2>
        <div className='header-buttons'>
          <button type='submit' form='add-incident-form' className='submit-btn'>
          Add
          </button>
        </div>
      </div>
      <div className='form-container'>
        <form id="add-incident-form" onSubmit={handleSubmit}>
          <div className='form-grid'>
            
            <div className='form-row'>
              <label htmlFor="asset-name">Asset Name:</label>
              <select 
              name="Asset_ID" 
              id="asset-name"
              onChange={handleChange}
              required
              >
                <option>-- Select Asset --</option>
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
              <label htmlFor="description">Incident Description:</label>
              <textarea 
              id="description" 
              name="Description" 
              rows={4} onChange={handleChange}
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
              >
                <option>-- Select User --</option>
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
              name="status" 
              defaultValue="Approved"
              onChange={handleChange}
              required
              >
                <option value="Approved">Approved</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <div className="form-row">
              <label htmlFor="note">Note:</label>
              <textarea 
              id="note" 
              name="note" 
              rows={4}
              onChange={handleChange}
              ></textarea>
            </div>

          </div>
        </form>
      </div>
    </div>
  )
}
export default Add;
