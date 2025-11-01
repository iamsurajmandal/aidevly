import { useParams } from "react-router-dom";
import { Box, Image, Text, Heading } from "@chakra-ui/react";
import { coursesMock } from "../data/courses";

const CourseDetail = () => {
    const { id } = useParams();
    const course = coursesMock.find((c) => c.id === Number(id));

    if (!course) return <Text>Course not found</Text>;

    return (
        <Box p={6}>
            <Image
                src={course.thumbnail}
                alt={course.title}
                borderRadius="md"
                mb={4}
            />

            <Heading mb={2}>{course.title}</Heading>
            <Text fontSize="lg">{course.instructor}</Text>
            <Text fontWeight="bold" fontSize="xl" mt={4}>
                ₹{course.price}
            </Text>
        </Box>
    );
};

export default CourseDetail;
