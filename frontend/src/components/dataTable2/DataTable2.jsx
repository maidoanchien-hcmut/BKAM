import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import "./dataTable.scss";

// Reusable DataTable with server-side pagination
const DataTable2 = ({ columns, rows, totalRecords, paginationModel, onPaginationChange, handler = {} }) => {
  const actionColumn = {
    field: "action",
    headerName: "Action",
    flex: 1,
    headerAlign:'center',
    renderCell: (params) => (
      <div className="action">
        {handler?.handleView && (
            <div className="view" onClick={ () => handler.handleView(params.row.id)}>
              <img src="/view.svg" alt="View" /> 
            </div>
        )}
        {handler?.handleDelete && (
            <div className="delete" onClick={ () => handler.handleDelete(params.row.id)}>
              <img src="/delete.svg" alt="Delete" />
            </div>
        )}
        {handler?.handleCopy && (
            <div className="copy" onClick={ () => handler.handleCopy(params.row.id)}>
              <img src="/copy.svg" alt="Copy" />
            </div>
        )}
      </div>
    )
  }
  

  return (
    <div className="dataTable">
      <DataGrid
        className="dataGrid"
        rows={rows}
        columns={[...columns, actionColumn]}
        // columns={columns}
        slots={{ toolbar: GridToolbar }}
        slotProps={{
          toolbar: {
            showQuickFilter: true,
            quickFilterProps: { debounceMs: 500 },
          },
        }}
        checkboxSelection
        disableRowSelectionOnClick
        paginationMode="server"
        rowCount={totalRecords}
        paginationModel={paginationModel}
        onPaginationModelChange={onPaginationChange}
      />
    </div>
  );
};

export default DataTable2;
