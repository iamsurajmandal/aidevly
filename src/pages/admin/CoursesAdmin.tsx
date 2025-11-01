import React from "react";
import { Heading, SimpleGrid, Box, Text, Button, HStack } from "@chakra-ui/react";
import { coursesMock } from "../../data/courses";

const CoursesAdmin: React.FC = () => {
    return (
        <>
            <HStack justify="space-between" mb={6}>
                <Heading>Courses</Heading>
                <Button colorScheme="teal">Create course</Button>
            </HStack>

            <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
                {coursesMock.map((c) => (
                    <Box key={c.id} bg="white" p={4} rounded="md" boxShadow="sm">
                        <Text fontWeight="bold">{c.title}</Text>
                        <Text fontSize="sm" color="gray.600">{c.instructor}</Text>
                        <HStack mt={3} spacing={3}>
                            <Button size="sm">Edit</Button>
                            <Button size="sm" colorScheme="red" variant="ghost">Delete</Button>
                        </HStack>
                    </Box>
                ))}
            </SimpleGrid>
        </>
    );
};

export default CoursesAdmin;
