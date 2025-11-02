import React, { useState } from "react";
import {
    Box,
    Heading,
    Text,
    Flex,
    Button,
    HStack,
    VStack,
    Divider,
    useColorModeValue,
    useDisclosure,
} from "@chakra-ui/react";
import Calendar from "../components/Calander";
import InterviewScheduleModal from "../components/InterviewScheduleModal";

const InterviewSchedulePage = () => {
    const bgBox = useColorModeValue("white", "gray.800");
    const borderClr = useColorModeValue("gray.200", "gray.700");
    const subtleText = useColorModeValue("gray.600", "gray.300");
    const infoBg = useColorModeValue("gray.50", "gray.700");

    const { isOpen, onOpen, onClose } = useDisclosure();
    const [interviews, setInterviews] = useState<any[]>([]);

    const handleSchedule = (data: any) => {
        setInterviews((prev) => [...prev, data]);
    };

    return (
        <Box px={6} py={8} maxW="1200px" mx="auto">
            {/* Header */}
            <Flex justify="space-between" align="center" mb={4}>
                <Box>
                    <Heading size="lg">Interview Scheduler</Heading>
                    <Text color={subtleText}>Plan and manage your mock interviews</Text>
                </Box>

                <Button onClick={onOpen} size="md">
                    + Schedule Interview
                </Button>
            </Flex>

            {/* Filters */}
            <HStack spacing={3} mb={6}>
                <Button variant="outline" size="sm">Today</Button>
                <Button variant="outline" size="sm">This Week</Button>
                <Button variant="outline" size="sm">This Month</Button>
            </HStack>

            <Flex gap={6} flexDir={{ base: "column", md: "row" }}>
                {/* Calendar */}
                <Box
                    flex="3"
                    p={4}
                    rounded="2xl"
                    borderWidth="1px"
                    borderColor={borderClr}
                    bg={bgBox}
                >
                    <Heading size="md" mb={4}>Calendar</Heading>
                    <Calendar />
                </Box>

                {/* Upcoming Interviews */}
                <Box
                    flex="2"
                    p={4}
                    rounded="2xl"
                    borderWidth="1px"
                    borderColor={borderClr}
                    bg={bgBox}
                >
                    <Heading size="md" mb={4}>Upcoming Interviews</Heading>

                    <VStack align="stretch" spacing={4}>
                        {interviews.length === 0 ? (
                            <Box p={3} rounded="xl" bg={infoBg}>
                                No interviews scheduled
                            </Box>
                        ) : (
                            interviews.map((item, i) => (
                                <Box key={i} p={3} rounded="xl" bg={infoBg}>
                                    <b>{item.fullName}</b> — {item.date}
                                    <br />
                                    {item.email} | {item.phone}
                                </Box>
                            ))
                        )}
                    </VStack>
                </Box>
            </Flex>

            <Divider my={8} />

            {/* History */}
            <Heading size="md" mb={4}>Past Sessions</Heading>
            <Box
                p={4}
                rounded="2xl"
                borderWidth="1px"
                borderColor={borderClr}
                bg={bgBox}
            >
                <Text color={useColorModeValue("gray.500", "gray.400")}>
                    No past interviews found
                </Text>
            </Box>

            {/* Modal */}
            <InterviewScheduleModal
                isOpen={isOpen}
                onClose={onClose}
                onSubmit={handleSchedule}
            />
        </Box>
    );
};

export default InterviewSchedulePage;
