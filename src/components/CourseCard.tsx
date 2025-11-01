import { Box, Image, Text } from "@chakra-ui/react";
import type { Course } from "../types/course";
import { Link } from "react-router-dom";

interface Props {
    course: Course;
}

const CourseCard = ({ course }: Props) => {
    if (!course) return null; // safety

    return (
        <Link to={`/course/${course.id}`}>
            <Box
                borderWidth="1px"
                borderRadius="lg"
                overflow="hidden"
                bg="white"
                boxShadow="sm"
                _hover={{
                    boxShadow: "md",
                    transform: "translateY(-4px)",
                    transition: "0.2s",
                }}
                height="100%" // makes card stretch evenly
            >
                <Image
                    src={course.thumbnail}
                    alt={course.title}
                    height="300px"       // ✅ fixed image height
                    width="100%"
                    objectFit="cover"    // ✅ keeps uniform cropping
                />

                <Box p="3">
                    <Text fontWeight="bold" noOfLines={2}>
                        {course.title}
                    </Text>
                    <Text fontSize="sm" color="gray.600" noOfLines={1}>
                        {course.instructor}
                    </Text>
                    <Text fontWeight="bold" mt={2}>
                        ₹{course.price}
                    </Text>
                </Box>
            </Box>
        </Link>
    );
};

export default CourseCard;
