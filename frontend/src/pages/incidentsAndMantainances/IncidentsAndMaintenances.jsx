import './incidentsAndMaintenances.scss';
import DataTable2 from '../../components/dataTable2/DataTable2'
import { Link } from 'react-router'
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from "react-router-dom";
const columns = [
  {
    field: 'id',
    headerName: 'ID',
    headerAlign: 'center',
    align: 'center',
    flex: 0.25,
  },
  {
    field: 'Description',
    headerName: 'Description',
    headerAlign: 'center',
    align: 'center',
    flex: 1.5,
  },
  {
    field: 'Asset',
    headerName: 'Asset Name',
    headerAlign: 'center',
    align: 'center',
    flex: 1,
  },
  {
    field: 'User',
    headerName: 'Reporter',
    headerAlign: 'center',
    align: 'center',
    flex: 1,
  },
  {
    field: 'Status',
    headerName: 'Status',
    headerAlign: 'center',
    align: 'center',
    flex: 1,
  },
  {
    field: 'createdAt',
    headerName: 'Reported At',
    headerAlign: 'center',
    align: 'center',
    flex: 1,
  },
  {
    field: 'updatedAt',
    headerName: 'Last Updated',
    headerAlign: 'center',
    align: 'center',
    flex: 1,
  },
];


const IncidentsAndMaintenances = () => {
  const [rows, setRows] = useState([])
  const [totalRecords, setTotalRecords] = useState(0)
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 50,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  useEffect(()=>{
    const fetchIncidentsAndMaintenances = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(`api/v1/incidents-maintenances/all?page=${paginationModel.page + 1}&limit=${paginationModel.pageSize}`);
        console.log(response.data) // Log to inspect the response
        const transformedRows = response.data.incidents.map((row) => {
          return {
          ...row,
          id: row.Incident_ID,
          createdAt: new Date(row.createdAt).toLocaleString(),
          updatedAt: new Date(row.updatedAt).toLocaleString(),
          }
        })
        setRows(transformedRows)
        setTotalRecords(response.data.totalRecords)

      } catch (error) {
        setError('Error fetching incidents and maintenances. Please try again later.');
      } finally {
        setLoading(false);
      }
    }
    fetchIncidentsAndMaintenances()
  },[paginationModel])
  const handlePaginationChange = (model) => {
    setPaginationModel(model);
  }

  if (loading) {
    return (
      <div className="assets">
        <div className="info">
          <div className="title">Incidents & Maintenances</div>
          <div className="button">
            {/* <Link to="/add">
              <button>Recycle Bin</button>
            </Link> */}
            <Link to="/add">
              <button>Add New Incident</button>
            </Link>
          </div>
        </div>
        <p>Loading incidents...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="assets">
        <div className="info">
          <div className="title">Add new incident</div>
          <div className="button">
            {/* <Link to="/add">
              <button>Recycle Bin</button>
            </Link> */}
            <Link to="/add">
              <button>Add New Incident</button>
            </Link>
          </div>
        </div>
        <p>{error}</p>
      </div>
    );
  }

  const actionHandler = {
    handleView: (id) => {
      navigate(`/incidents-maintenances/${id}`);
    },
    handleDelete: async (id) => {
      const confirmDelete = window.confirm("Are you sure you want to delete this incident?");
      if (!confirmDelete) return;
      try {
        await axios.delete(`api/v1/incidents-maintenances/delete/${id}`).then(window.location.reload())
        alert("Incident deleted successfully")
      } catch (error) {
        alert("Error deleting incident. Please try again later.");
      }

    },
  }
  return (
    <div className='incidents-maintenances'>
      <div className='info'>
        <div className='title'>Incidents & Maintenances</div>
        <div className='button'>
          <Link to="add">
          <button>Add New Incident</button>
          </Link>
        </div>
      </div>
      <div>
        <DataTable2
        columns={columns}
        rows={rows}
        totalRecords={totalRecords}
        paginationModel={paginationModel}
        onPaginationChange={handlePaginationChange}
        handler={actionHandler}
        sx={{ overflowX: 'auto' }}
        />
      </div>
    </div>
  )
}


export default IncidentsAndMaintenances