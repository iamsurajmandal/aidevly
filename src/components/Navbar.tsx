import React from "react";
import {
    Box,
    Flex,
    Text,
    Button,
    IconButton,
    useColorMode,
    Tooltip,
    HStack,
    Menu,
    MenuButton,
    MenuList,
    MenuItem,
    useDisclosure,
    Image
} from "@chakra-ui/react";
import { MoonIcon, SunIcon, HamburgerIcon } from "@chakra-ui/icons";
import { Link as RouterLink } from "react-router-dom";

const Navbar: React.FC = () => {
    const { colorMode, toggleColorMode } = useColorMode();
    const { isOpen, onOpen, onClose } = useDisclosure();

    return (
        <Box
            bg={colorMode === "light" ? "brand.500" : "gray.900"}
            color="white"
            px={6}
            py={3}
            width="100%"
        >
            <Flex align="center" maxW="1200px" mx="auto">
                {/* ✅ Logo */}
                <RouterLink  to="/">
                <Image
                    src={colorMode === "light" ? "/navbar-logo.png" : "/aidevly-logo-transparent.png"}
                    alt="Aidevly"
                    height="100px"
                    objectFit="contain"
                />
                </RouterLink>
                <Flex flex="1" justify="flex-end" align="center">
                    {/* ✅ Desktop Menu */}
                    <HStack spacing={3} display={{ base: "none", md: "flex" }}>
                        <Button as={RouterLink} to="/courses" variant="ghost" color="white">
                            Courses
                        </Button>

                        <Button as={RouterLink} to="/interview-simulator" variant="ghost" color="white">
                            Interview Simulator
                        </Button>

                        <Button as={RouterLink} to="/ai-mentor" variant="ghost" color="white">
                            AI Mentor
                        </Button>

                        <Button as={RouterLink} to="/debug-practice" variant="ghost" color="white">
                            Debug Practice
                        </Button>

                        <Button as={RouterLink} to="/scoreboard" variant="ghost" color="white">
                            Scoreboard
                        </Button>

                        <Button as={RouterLink} to="/interview-schedule" variant="ghost" color="white">
                            Interview Schedule
                        </Button>

                        <Button as={RouterLink} to="/login" variant="outline" color="white">
                            Login
                        </Button>
                        <Button as={RouterLink} to="/signup" variant="outline" color="white">
                            Sign Up
                        </Button>
                    </HStack>

                    {/* 🌙 Dark Mode Toggle */}
                    <Tooltip label={colorMode === "light" ? "Switch to dark" : "Switch to light"}>
                        <IconButton
                            aria-label="Toggle color mode"
                            onClick={toggleColorMode}
                            icon={colorMode === "light" ? <MoonIcon /> : <SunIcon />}
                            variant="ghost"
                            color="white"
                            ml={2}
                        />
                    </Tooltip>

                    {/* 📱 Mobile Menu */}
                    <Menu isOpen={isOpen}>
                        <MenuButton
                            as={IconButton}
                            icon={<HamburgerIcon />}
                            variant="ghost"
                            color="white"
                            ml={2}
                            display={{ base: "flex", md: "none" }}
                            onClick={isOpen ? onClose : onOpen}
                        />
                        <MenuList
                            bg={colorMode === "light" ? "white" : "gray.800"}
                            color={colorMode === "light" ? "black" : "white"}
                        >
                            <MenuItem as={RouterLink} to="/courses" color={colorMode === "light" ? "black" : "white"}>
                                Courses
                            </MenuItem>
                            <MenuItem as={RouterLink} to="/interview-simulator" color={colorMode === "light" ? "black" : "white"}>
                                Interview Simulator
                            </MenuItem>
                            <MenuItem as={RouterLink} to="/ai-mentor" color={colorMode === "light" ? "black" : "white"}>
                                AI Mentor
                            </MenuItem>
                            <MenuItem as={RouterLink} to="/debug-practice" color={colorMode === "light" ? "black" : "white"}>
                                Debug Practice
                            </MenuItem>
                            {/*<MenuItem as={RouterLink} to="/scoreboard" color={colorMode === "light" ? "black" : "white"}>*/}
                            {/*    Scoreboard*/}
                            {/*</MenuItem>*/}
                            <MenuItem as={RouterLink} to="/interview-schedule" color={colorMode === "light" ? "black" : "white"}>
                                Interview Schedule
                            </MenuItem>
                            <MenuItem as={RouterLink} to="/login" color={colorMode === "light" ? "black" : "white"}>
                                Login
                            </MenuItem>
                            <MenuItem as={RouterLink} to="/signup" color={colorMode === "light" ? "black" : "white"}>
                                Sign Up
                            </MenuItem>
                        </MenuList>

                    </Menu>
                </Flex>
            </Flex>
        </Box>
    );
};

export default Navbar;
