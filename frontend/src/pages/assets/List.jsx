import DataTable from '../../components/dataTable/dataTable'
import './assets.scss'
import { Link } from 'react-router'
import { useEffect, useState } from 'react';
import axios from 'axios';

const columns = [
  {
    field: 'id',
    headerName: 'ID',
    width: 50,
    headerAlign: 'center',
    align: 'center',
  },
  {
    field: 'Asset_Name',
    headerName: 'Asset Name',
    width: 400,
    headerAlign: 'center',
    align: 'center',
  },
  // {
  //   field: 'AssetType',
  //   headerName: 'Asset Type',
  //   width: 120,
  //   headerAlign: 'center',
  //   align: 'center',
  //   valueGetter: (value, row) => row.AssetType?.Asset_Type_Name || 'N/A',
  // },
  // {
  //   field: 'Vendor',
  //   headerName: 'Vendor',
  //   width: 150,
  //   headerAlign: 'center',
  //   align: 'center',
  //   valueGetter: (value, row) => row.Vendor?.Vendor_Name || 'N/A',
  // },
  // {
  //   field: 'Location',
  //   headerName: 'Location',
  //   width: 150,
  //   headerAlign: 'center',
  //   align: 'center',
  //   valueGetter: (value, row) => row.Location?.Location_Name || 'N/A',
  // },
  // {
  //   field: 'Purchase_Date',
  //   headerName: 'Purchase Date',
  //   width: 120,
  //   headerAlign: 'center',
  //   align: 'center',
  // },
  // {
  //   field: 'Warranty_Expiration',
  //   headerName: 'Warranty Expiration',
  //   width: 140,
  //   headerAlign: 'center',
  //   align: 'center',
  // },
  {
    field: 'Status',
    headerName: 'Status',
    width: 400,
    headerAlign: 'center',
    align: 'center',
  },
];

const Assets = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  

  useEffect(() => {
    const fetchAssets = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(`api/v1/asset/all`);
        console.log(response.data); // Log to inspect the response
        const data = response.data.data || response.data || [];
        const transformedRows = data.map((row) => ({
          ...row,
          id: row.Asset_ID, // Add id field mapped from Asset_ID
        }));
        setRows(transformedRows);
      } catch (err) {
        console.error('Error fetching assets:', err);
        setError('Failed to load assets. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
  
    fetchAssets();
  }, []);

  if (loading) {
    return (
      <div className="assets">
        <div className="info">
          <div className="title">Assets</div>
          <div className="button">
            {/* <Link to="/add">
              <button>Recycle Bin</button>
            </Link> */}
            <Link to="/add">
              <button>Add New Asset</button>
            </Link>
          </div>
        </div>
        <p>Loading assets...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="assets">
        <div className="info">
          <div className="title">Assets</div>
          <div className="button">
            {/* <Link to="/add">
              <button>Recycle Bin</button>
            </Link> */}
            <Link to="/add">
              <button>Add New Asset</button>
            </Link>
          </div>
        </div>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="assets">
      <div className="info">
        <div className="title">Assets</div>
        <div className="button">
          {/* <Link to="/add">
            <button>Recycle Bin</button>
          </Link> */}
          <Link to="/add">
            <button>Add New Asset</button>
          </Link>
        </div>
      </div>
      <DataTable
        columns={columns}
        rows={rows}
        slug="assets"
        sx={{ overflowX: 'auto' }}
      />
    </div>
  );
};

export default Assets;
