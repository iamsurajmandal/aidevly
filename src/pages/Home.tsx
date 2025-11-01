import { Box, Heading, SimpleGrid, Spinner } from "@chakra-ui/react";
import CourseCard from "../components/CourseCard";
import { useCourses } from "../hooks/useCourses";

const Home = () => {
    const { data: courses, loading } = useCourses();

    if (loading)
        return (
            <Box
                minH="60vh"
                display="flex"
                justifyContent="center"
                alignItems="center"
            >
                <Spinner size="xl" thickness="4px" speed="0.65s" color="teal.500" />
            </Box>
        );

    return (
        <Box bg="gray.50" minH="100vh" py={10}>
            <Box
                maxW="60%" // ✅ 60% width area
                mx="auto" // ✅ center horizontally
                p={6}
                bg="white"
                borderRadius="lg"
                boxShadow="sm"
            >
                <Heading mb={6} fontSize="2xl">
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
