import React, { useState } from "react";
import {
    Box,
    Flex,
    Text,
    IconButton,
    useColorModeValue,
    Grid,
} from "@chakra-ui/react";
import { ChevronLeftIcon, ChevronRightIcon } from "@chakra-ui/icons";

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const Calendar = () => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const bg = useColorModeValue("gray.50", "gray.700");
    const dayBg = useColorModeValue("white", "gray.800");
    const todayBg = useColorModeValue("accent.500", "accent.400");
    const todayColor = "white";

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const dates = Array.from({ length: firstDay }, () => null).concat(
        Array.from({ length: daysInMonth }, (_, i) => i + 1)
    );

    const changeMonth = (direction: number) => {
        setCurrentDate(new Date(year, month + direction, 1));
    };

    const today = new Date();

    return (
        <Box>
            {/* Header */}
            <Flex justify="space-between" align="center" mb={3}>
                <IconButton
                    size="sm"
                    aria-label="prev"
                    icon={<ChevronLeftIcon />}
                    onClick={() => changeMonth(-1)}
                    variant="ghost"
                />
                <Text fontWeight="bold">
                    {currentDate.toLocaleString("default", { month: "long" })} {year}
                </Text>
                <IconButton
                    size="sm"
                    aria-label="next"
                    icon={<ChevronRightIcon />}
                    onClick={() => changeMonth(1)}
                    variant="ghost"
                />
            </Flex>

            {/* Days */}
            <Grid templateColumns="repeat(7, 1fr)" textAlign="center" mb={2}>
                {days.map((d) => (
                    <Text key={d} fontSize="sm" fontWeight="bold" color="accent.500">
                        {d}
                    </Text>
                ))}
            </Grid>

            {/* Dates */}
            <Grid templateColumns="repeat(7, 1fr)" gap={2}>
                {dates.map((date, idx) => {
                    const isToday =
                        date &&
                        date === today.getDate() &&
                        month === today.getMonth() &&
                        year === today.getFullYear();

                    return (
                        <Flex
                            key={idx}
                            align="center"
                            justify="center"
                            h="40px"
                            bg={isToday ? todayBg : dayBg}
                            color={isToday ? todayColor : undefined}
                            rounded="md"
                            cursor={date ? "pointer" : "default"}
                            border="1px solid"
                            borderColor={useColorModeValue("gray.200", "gray.600")}
                            _hover={{ bg: isToday ? todayBg : bg }}
                        >
                            {date ?? ""}
                        </Flex>
                    );
                })}
            </Grid>
        </Box>
    );
};

export default Calendar;
