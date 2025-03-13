import { Link } from "react-router";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import "./dataTable.scss";

const DataTable = ({ columns, rows, slug}) => {
  const handleDelete = (id) => {
    console.log(`Deleting item with ID: ${id}`);
    // Add API call or delete logic here
    // axios.delete(`/api/${slug}/id`)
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
        <Link to={`/add`}>
          <img src="/copy.svg" alt="Copy" />
        </Link>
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
