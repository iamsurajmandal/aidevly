import { Box, Image, Text, useColorMode } from "@chakra-ui/react";
import type { Course } from "../types/course";
import { Link } from "react-router-dom";

interface Props {
    course: Course;
}

const CourseCard = ({ course }: Props) => {
    const { colorMode } = useColorMode();

    if (!course) return null;

    return (
        <Link to={`/course/${course.id}`} style={{ width: "100%" }}>
            <Box
                borderWidth="1px"
                borderRadius="lg"
                overflow="hidden"
                bg={colorMode === "light" ? "white" : "gray.800"}
                borderColor={colorMode === "light" ? "gray.200" : "gray.700"}
                boxShadow="sm"
                _hover={{
                    boxShadow: "md",
                    transform: "translateY(-4px)",
                    transition: "0.2s",
                }}
                height="100%"
            >
                <Image
                    src={course.thumbnail}
                    alt={course.title}
                    width="100%"
                    height={{ base: "180px", sm: "220px", md: "260px" }}
                    objectFit="cover"
                />

                <Box p={{ base: 2, md: 3 }}>
                    <Text
                        fontWeight="bold"
                        noOfLines={2}
                        fontSize={{ base: "sm", md: "md" }}
                        color={colorMode === "light" ? "gray.800" : "white"}
                    >
                        {course.title}
                    </Text>

                    <Text
                        fontSize="sm"
                        color={colorMode === "light" ? "gray.600" : "gray.300"}
                        noOfLines={1}
                    >
                        {course.instructor}
                    </Text>

                    <Text
                        fontWeight="bold"
                        mt={2}
                        fontSize={{ base: "md", md: "lg" }}
                        color={colorMode === "light" ? "brand.500" : "brand.300"}
                    >
                        ₹{course.price}
                    </Text>
                </Box>
            </Box>
        </Link>
    );
};

export default CourseCard;
