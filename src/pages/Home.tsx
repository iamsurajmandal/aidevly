import { Box, Heading, SimpleGrid, Spinner, useColorMode } from "@chakra-ui/react";
import CourseCard from "../components/CourseCard";
import { useCourses } from "../hooks/useCourses";

const Home = () => {
    const { data: courses, loading } = useCourses();
    const { colorMode } = useColorMode();

    if (loading)
        return (
            <Box
                minH="60vh"
                display="flex"
                justifyContent="center"
                alignItems="center"
                bg={colorMode === "light" ? "gray.50" : "gray.900"}
            >
                <Spinner size="xl" thickness="4px" speed="0.65s" color="brand.400" />
            </Box>
        );

    return (
        <Box
            bg={colorMode === "light" ? "gray.50" : "gray.900"}
            minH="100vh"
            py={10}
        >
            <Box
                maxW="60%"
                mx="auto"
                p={6}
                bg={colorMode === "light" ? "white" : "gray.800"}
                borderRadius="lg"
                boxShadow="sm"
                borderWidth="1px"
                borderColor={colorMode === "light" ? "gray.200" : "gray.700"}
            >
                <Heading
                    mb={6}
                    fontSize="2xl"
                    color={colorMode === "light" ? "gray.800" : "white"}
                >
                    Top Courses
                </Heading>

                <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={6}>
                    {courses.map((course) => (
                        <CourseCard key={course.id} course={course} />
                    ))}
                </SimpleGrid>
            </Box>
        </Box>
    );
};

export default Home;
