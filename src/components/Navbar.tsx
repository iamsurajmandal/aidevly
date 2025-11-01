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

// ✅ Import logo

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
                <Image
                    src={colorMode === "light" ? "/navbar-logo.png" : "/aidevly-logo-transparent.png"}
                    alt="Aidevly"
                    height="90px"

                    objectFit="contain"
                />



                <Flex flex="1" justify="flex-end" align="center">

                {/* Desktop Menu */}
                    <HStack
                        spacing={3}
                        display={{ base: "none", md: "flex" }}
                    >
                        <Button as={RouterLink} to="/courses" variant="ghost" color="white">
                            Courses
                        </Button>
                        <Button as={RouterLink} to="/login" variant="outline" color="white">
                            Login
                        </Button>
                        <Button as={RouterLink} to="/signup" variant="outline" color="white">
                            Sign Up
                        </Button>
                    </HStack>

                    {/* Dark Mode Toggle */}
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

                    {/* Mobile Menu */}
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
                        <MenuList bg={colorMode === "light" ? "white" : "gray.800"}>
                            <MenuItem as={RouterLink} to="/courses">Courses</MenuItem>
                            <MenuItem as={RouterLink} to="/login">Login</MenuItem>
                            <MenuItem as={RouterLink} to="/signup">Sign Up</MenuItem>
                        </MenuList>
                    </Menu>
                </Flex>
            </Flex>
        </Box>
    );
};

export default Navbar;
