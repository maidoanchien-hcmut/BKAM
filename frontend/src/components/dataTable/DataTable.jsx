import { Link } from "react-router";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import "./dataTable.scss";
import axios from 'axios';

const DataTable = ({ columns, rows, slug}) => {
  const handleDelete = async (id) => {
    console.log(`Deleting item with ID: ${id}`);
    // Add API call or delete logic here
    try {
      await axios.patch(`api/v1/asset/${id}`).then(window.location.reload());
    } catch (error) {
      console.error('Error deleting assets:', error);
    }
  };
  
  const handleCopy = async (id) => {
    console.log(`Create new copy with ID: ${id}`);

    // Add API call or delete logic here
    try {
      await axios.post(`api/v1/asset/${id}`).then(window.location.reload());
    } catch (error) {
      console.error(`Error creating new copy of instance: ${id}`, error);
    }
  };
  
  const actionColumn = {
    field: "action",
    headerName: "Action",
    width: 200,
    headerAlign:'center',
    renderCell: (params) => (
      <div className="action">
        <div className="view">
          <Link to={`/${slug}/${params.row.id}`}>
            <img src="/view.svg" alt="View" />
          </Link>
        </div>
        <div className="delete" onClick={() => handleDelete(params.row.id)}>
          <img src="/delete.svg" alt="Delete" />
        </div>
        <div className="copy" onClick={() => handleCopy(params.row.id)}>
          <img src="/copy.svg" alt="Copy" />
        </div>
      </div>
    ),
  };

  return (
    <div className="dataTable">
      <DataGrid
        className="dataGrid"
        rows={rows}
        columns={[...columns, actionColumn]}
        // columns={columns}
        initialState={{
          pagination: {
            paginationModel: {
              pageSize: 10,
            },
          },
        }}
        slots={{ toolbar: GridToolbar }}
        slotProps={{
          toolbar: {
            showQuickFilter: true,
            quickFilterProps: { debounceMs: 500 },
          },
        }}
        pageSizeOptions={[5, 10, 20]}
        checkboxSelection
        disableRowSelectionOnClick
      />
    </div>
  );
};

export default DataTable;
