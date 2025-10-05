import { Box, Tab, Tabs, Typography } from "@mui/material";
import {
  BoxContainer,
  BoxHeader,
  BoxSelect,
} from "./styled";
import { useState } from "react";
import Facility from "../Facility/facility";
import FacilityGrouping from "../Facility/facilityGroup";

interface TableProps {
  rows: any[];
  columns: any[];
}

const TableComponent = ({ columns, rows }: TableProps) => {
  const [activeTab, setActiveTab] = useState(0);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    console.log(event);
    setActiveTab(newValue);
  }
  
  const navbarMain = [
    { name: "Facility Management" },
    { name: "User Management" },
    { name: "System Configuration" },
  ];
  const facilityTabs = [
    { name: "Facility", component: <Facility rows={rows} columns={columns} /> },
    { name: "Facility Grouping", component: <FacilityGrouping /> },
  ];

  return (
    <BoxContainer>
      {/* Navbar Top */}
      <BoxHeader>
        <BoxSelect>
          {navbarMain.map((item) => (
            <Typography key={item.name} variant="body1" fontWeight="bold">
              {item.name}
            </Typography>
          ))}
        </BoxSelect>
        <div>
          <img
            src=""
            alt="Profile"
            style={{ width: "40px", borderRadius: "50%" }}
          />
        </div>
      </BoxHeader>
       {/* Facility Tabs */}
       <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 2 }}>
        <Tabs
          value={activeTab}
          onChange={handleTabChange}
          aria-label="facility tabs"
        >
          {facilityTabs.map((tab, index) => (
            <Tab key={tab.name} label={tab.name} id={`tab-${index}`} />
          ))}
        </Tabs>
      </Box>
      {facilityTabs[activeTab].component}
    </BoxContainer>
  );
};

export default TableComponent;