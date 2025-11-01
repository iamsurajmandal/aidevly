import React from "react";
import { Flex, Box } from "@chakra-ui/react";
import Sidebar from "./Sidebar";

const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <Flex minH="100vh" bg="gray.50">
            <Sidebar />
            <Box flex="1" p={{ base: 4, md: 8 }}>
                {children}
            </Box>
        </Flex>
    );
};

export default DashboardLayout;
