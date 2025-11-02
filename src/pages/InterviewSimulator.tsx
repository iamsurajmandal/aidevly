import React, { useState } from "react";
import {
    Box,
    Heading,
    Text,
    Input,
    Select,
    Button,
    HStack,
    VStack,
    Tag,
    Flex,
    useColorModeValue,
    Divider,
} from "@chakra-ui/react";

const challengesList = [
    { id: 1, title: "Two Sum", level: "Beginner" },
    { id: 2, title: "Reverse Linked List", level: "Intermediate" },
    { id: 3, title: "LRU Cache", level: "Advanced" },
    { id: 4, title: "Binary Search", level: "Beginner" },
    { id: 5, title: "Graph Cycle Detection", level: "Advanced" },
    { id: 6, title: "Valid Parentheses", level: "Intermediate" },
];

const levelColors = {
    Beginner: "blue",
    Intermediate: "yellow",
    Advanced: "green",
};

const durations = ["5m", "10m", "15m", "20m", "30m", "1h", "3h"];

const InterviewSimulator = () => {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("");
    const [selectedChallenge, setSelectedChallenge] = useState(null);
    const [duration, setDuration] = useState("");

    const filteredChallenges = challengesList.filter((c) =>
        c.title.toLowerCase().includes(search.toLowerCase()) &&
        (filter ? c.level === filter : true)
    );

    const bgBox = useColorModeValue("white", "gray.800");
    const borderClr = useColorModeValue("gray.200", "gray.700");
    const subtleText = useColorModeValue("gray.600", "gray.300");

    return (
        <Box px={6} py={8} maxW="900px" mx="auto">
            <Heading size="lg" mb={2}>Interview Simulator</Heading>
            <Text color={subtleText} mb={6}>
                Select challenges, set a duration, and start your coding interview session.
            </Text>

            {/* Search & Filter */}
            <HStack mb={4} spacing={3}>
                <Input
                    placeholder="Search challenge..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <Select placeholder="Filter by level" onChange={(e) => setFilter(e.target.value)}>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                </Select>
            </HStack>

            {/* Challenge List */}
            <VStack align="stretch" spacing={3} mb={6}>
                {filteredChallenges.map((c) => (
                    <Flex
                        key={c.id}
                        justify="space-between"
                        align="center"
                        p={3}
                        borderWidth="1px"
                        rounded="md"
                        bg={bgBox}
                        borderColor={borderClr}
                        cursor="pointer"
                        onClick={() => setSelectedChallenge(c)}
                        _hover={{ borderColor: "brand.400" }}
                        boxShadow={selectedChallenge?.id === c.id ? "0 0 0 2px #407ADB" : "none"}
                    >
                        <Text fontWeight="500">{c.title}</Text>
                        <Tag colorScheme={levelColors[c.level]}>{c.level}</Tag>
                    </Flex>
                ))}
            </VStack>

            <Divider mb={4} />

            {/* Duration Picker */}
            <Box mb={4}>
                <Heading size="sm" mb={2}>Select Duration</Heading>
                <HStack spacing={2} wrap="wrap">
                    {durations.map((d) => (
                        <Button
                            key={d}
                            variant={duration === d ? "solid" : "outline"}
                            size="sm"
                            onClick={() => setDuration(d)}
                        >
                            {d}
                        </Button>
                    ))}
                </HStack>
            </Box>

            {/* Start Button */}
            <Button
                w="full"
                isDisabled={!selectedChallenge || !duration}
                onClick={() => alert(`Starting interview: ${selectedChallenge.title} for ${duration}`)}
            >
                Start Interview
            </Button>
        </Box>
    );
};

export default InterviewSimulator;