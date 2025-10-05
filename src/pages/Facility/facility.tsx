import { Box, Button, MenuItem, TextField, Typography, type TableProps } from '@mui/material'
import { BoxButton, BoxInput, BoxMain, BoxPage, TopTable } from '../components/styled'
import { purple } from '@mui/material/colors'
import { DataGrid } from '@mui/x-data-grid'

const Facility = ({ rows, columns }: any) => {
  return (
    <Box>
    {/* Facility Management Header */}
    <div style={{ marginBottom: "16px" }}>
      <Typography variant="h5">Facility Management</Typography>
      <Typography variant="body2">
        Manage your Facilities and their account permissions here.
      </Typography>
    </div>

    {/* Facility List + Create Button */}
    <TopTable>
      <Typography fontSize="20px" fontWeight="bold">
        Facility list (25 facilities)
      </Typography>
      <Button
        variant="contained"
        style={{
          backgroundColor: purple[500],
          color: "white",
        }}
      >
        + Create Facility
      </Button>
    </TopTable>

    {/* Main Content */}
    <BoxMain>
      {/* Input Fields */}
      <BoxInput>
        <TextField label="Facility Name" variant="outlined" size="small" />
        <TextField
          label="Address"
          variant="outlined"
          size="small"
          style={{ marginLeft: "10px" }}
        />
        <TextField
          select
          label="Status"
          variant="outlined"
          size="small"
          style={{ marginLeft: "10px", width: "150px" }}
        >
          <MenuItem value="All">All</MenuItem>
          <MenuItem value="Active">Active</MenuItem>
          <MenuItem value="Inactive">Inactive</MenuItem>
        </TextField>
        <TextField
          label="Facility Admin"
          variant="outlined"
          size="small"
          style={{ marginLeft: "10px" }}
        />
        <TextField
          select
          label="EMR"
          variant="outlined"
          size="small"
          style={{ marginLeft: "10px", width: "150px" }}
        >
          <MenuItem value="All">All</MenuItem>
          <MenuItem value="Point-Click-Care">Point-Click-Care</MenuItem>
          <MenuItem value="Gehimed">Gehimed</MenuItem>
        </TextField>
      </BoxInput>

      {/* Buttons */}
      <BoxButton>
        <Button
          variant="contained"
          style={{
            backgroundColor: "white",
            color: purple[500],
            border: `1px solid ${purple[500]}`,
          }}
        >
          Reset
        </Button>
        <Button
          variant="contained"
          style={{ backgroundColor: purple[500], color: "white" }}
        >
          Search
        </Button>
      </BoxButton>
    </BoxMain>

    {/* Data Grid */}
    <BoxPage>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          pagination: { paginationModel: { pageSize: 5, page: 0 } },
        }}
        pageSizeOptions={[5, 10, 20]}
      />
    </BoxPage>
  </Box>
  )
}

export default Facility