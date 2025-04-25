import './incidentsAndMaintenances.scss';
import DataTable2 from '../../components/dataTable2/DataTable2'
import { Link } from 'react-router'
import { useEffect, useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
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
    handleView: async (id) => {
      try {
        Swal.fire({
          title: 'Loading...',
          text: 'Fetching incident details...',
          allowOutsideClick: false,
          allowEscapeKey: false,
          didOpen: () => {
            Swal.showLoading();
          },
        });

        const res = await axios.get(`api/v1/incidents-maintenances/${id}`)
        const incident = { ...res.data, 
          createdAt: new Date(res.data.createdAt).toLocaleString(), 
          updatedAt: new Date(res.data.updatedAt).toLocaleString() };
        let statusHistoryHTML = '';
        incident.StatusHistories.forEach(history => {
          statusHistoryHTML += `
            <p><strong>Status: </strong>${history.Status} <strong>At: </strong>${new Date(history.TimeStamps).toLocaleString()}</p>
          `;
        });
        Swal.fire({
          title: "Incident Details",
          html: `
            <div style="text-align: left;  line-height: 2; max-height: 500px; overflow-y: auto;">
              <p><strong>Asset Id: </strong>${incident.Asset_ID}</p>
              <p><strong>Asset Name: </strong>${incident.Asset_Name}</p>
              <p><strong>Reporter Id: </strong>${incident.User_ID}</p>
              <p><strong>Reporter Name: </strong>${incident.User_Name}</p>
              <p><strong>Status: </strong> <span style="font-weight: 500;">${incident.Status}</span></p>
              <p><strong>Description: </strong>${incident.Description}</p>
              <p><strong>Note: </strong>${incident.Note}</p>
              <p><strong>Reported At: </strong>${incident.createdAt}</p>
              <p><strong>Updated At: </strong>${incident.updatedAt}</p>
              <hr>
              <h3>Status History</h3>
              ${statusHistoryHTML}

            </div>
          `,

          // icon: 'info',
          showCancelButton: true,
          confirmButtonText: 'Edit',
          width: '600px',
        }).then((result) => {
          if (result.isConfirmed) {
            window.location.href = `/incidents-maintenances/edit/${id}`;
          }
        })
      } catch (error) {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Could not fetch incident details. Please try again.',
        })
      }
      
    },
    handleDelete: async (id) => {
      const result = await Swal.fire({
        title: 'Are you sure?',
        text: "This incident will be permanently deleted!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Yes, delete it!'
      });

      if (result.isConfirmed) {
        try {
          Swal.fire({
            text: 'Deleting Incident...',
            allowOutsideClick: false,
            allowEscapeKey: false,
            didOpen: () => {
              Swal.showLoading();
            },
          });
          await axios.delete(`api/v1/incidents-maintenances/delete/${id}`);
          Swal.fire(
            'Deleted!',
            'The incident has been deleted.',
            'success'
          ).then(() => {
            setRows((prevRows) => prevRows.filter((row) => row.id !== id));
          });
        } catch (error) {
          Swal.fire(
            'Error!',
            'Could not delete the incident. Please try again.',
            'error'
          );
          console.error("Delete error:", error);
        }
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