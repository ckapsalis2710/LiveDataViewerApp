// AI advice sought on: AG Grid column definitions, theming with themeQuartz, and header centering via CSS
import { AgGridReact } from 'ag-grid-react';
import { ModuleRegistry, AllCommunityModule, themeQuartz } from 'ag-grid-community';
import { useMemo } from 'react';

ModuleRegistry.registerModules([AllCommunityModule]);

const myTheme = themeQuartz.withParams({
  spacing: 8,
  accentColor: '#3b82f6',
  borderRadius: 8,
});

export function DataTable({ rows }) {
  const columnDefs = useMemo(() => [
    { 
      field: 'id', 
      headerName: 'ID', 
      sortable: true, 
      flex: 1,
      minWidth: 60,
      maxWidth: 100,
      cellClass: 'font-mono',
      cellStyle: { textAlign: 'center' }
    },
    { 
      field: 'value', 
      headerName: 'Value', 
      sortable: true, 
      flex: 2,
      minWidth: 100,
      maxWidth: 150,
      cellClass: 'font-mono',
      cellStyle: { textAlign: 'center' }
    },
    { 
      field: 'timestamp', 
      headerName: 'Timestamp', 
      sortable: true, 
      flex: 3,
      minWidth: 180,
      maxWidth: 250,
      cellStyle: { textAlign: 'center' }, 
      valueFormatter: (params) => {
        if (!params.value) return '—';
        return new Date(params.value).toLocaleTimeString('en-US', {
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          fractionalSecondDigits: 3
        });
      },
      cellClass: 'font-mono'
    }
  ], []);

  const defaultColDef = useMemo(() => ({
    resizable: true,
    sortable: true,
  }), []);

  return (
    <div className="w-full h-[400px] ag-grid-centered-header">
      <AgGridReact
        rowData={rows}
        columnDefs={columnDefs}
        defaultColDef={defaultColDef}
        theme={myTheme} 
        animateRows={false}
        enableCellTextSelection={true}
        suppressCellFocus={true}
      />
    </div>
  );
}