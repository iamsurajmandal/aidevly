import { useParams } from "react-router-dom";
import { Box, Image, Text, Heading, Container } from "@chakra-ui/react";
import { coursesMock } from "../data/courses";

const CourseDetail = () => {
    const { id } = useParams();
    const course = coursesMock.find((c) => c.id === Number(id));

    if (!course) return <Text>Course not found</Text>;

    return (
        <Box bg="gray.100" minH="100vh" py={6}>
            <Container maxW={{ base: "100%", md: "60%" }} px={{ base: 2, md: 0 }}>
                <Image
                    src={course.thumbnail}
                    alt={course.title}
                    borderRadius="md"
                    mb={4}
                    w="100%"
                    h={{ base: "220px", md: "350px" }}
                    objectFit="cover"
                />

                <Heading mb={2}>{course.title}</Heading>

                <Text fontSize="lg" color="gray.600">
                    {course.instructor}
                </Text>

                <Text fontWeight="bold" fontSize="2xl" mt={4}>
                    ₹{course.price}
                </Text>
            </Container>
        </Box>
    );
};

export default CourseDetail;
