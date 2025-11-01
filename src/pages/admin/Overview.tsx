import React from "react";
import { Heading, SimpleGrid, Box, Text } from "@chakra-ui/react";

const Overview: React.FC = () => {
    return (
        <>
            <Heading mb={6}>Overview</Heading>

            <SimpleGrid columns={{ base: 1, md: 3 }} gap={4}>
                <Box bg="white" p={4} rounded="md" boxShadow="sm">
                    <Text fontSize="sm">Total Courses</Text>
                    <Text fontWeight="bold" fontSize="2xl">32</Text>
                </Box>

                <Box bg="white" p={4} rounded="md" boxShadow="sm">
                    <Text fontSize="sm">Students</Text>
                    <Text fontWeight="bold" fontSize="2xl">12,400</Text>
                </Box>

                <Box bg="white" p={4} rounded="md" boxShadow="sm">
                    <Text fontSize="sm">Revenue</Text>
                    <Text fontWeight="bold" fontSize="2xl">₹1.2M</Text>
                </Box>
            </SimpleGrid>
        </>
    );
};

export default Overview;
