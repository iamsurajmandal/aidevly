import React from "react";
import {
    Box,
    VStack,
    Text,
    Icon,
    useDisclosure,
    Drawer,
    DrawerOverlay,
    DrawerContent,
    DrawerCloseButton,
    DrawerBody,
    Button,
    HStack,
    IconButton,
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { HamburgerIcon } from "@chakra-ui/icons";

const NavItem: React.FC<{ label: string; to: string }> = ({ label, to }) => (
    <Box as={RouterLink} to={to} px={3} py={2} rounded="md" _hover={{ bg: "gray.100" }}>
        <Text>{label}</Text>
    </Box>
);

const SidebarContent: React.FC = () => (
    <Box w="220px" p={4} bg="white" borderRight="1px solid" borderColor="gray.100" minH="100vh">
        <Text fontWeight="bold" mb={6}>Admin</Text>
        <VStack align="stretch" spacing={1}>
            <NavItem label="Overview" to="/admin" />
            <NavItem label="Courses" to="/admin/courses" />
            <NavItem label="Students" to="/admin/students" />
            <NavItem label="Instructors" to="/admin/instructors" />
            <NavItem label="Settings" to="/admin/settings" />
        </VStack>
    </Box>
);

const Sidebar: React.FC = () => {
    const { isOpen, onOpen, onClose } = useDisclosure();

    return (
        <>
            {/* Mobile: hamburger */}
            <HStack display={{ base: "flex", md: "none" }} px={3} py={2} bg="transparent">
                <IconButton aria-label="Open menu" icon={<HamburgerIcon />} onClick={onOpen} />
                <Text fontWeight="bold">Admin</Text>
            </HStack>

            {/* Drawer for mobile */}
            <Drawer placement="left" onClose={onClose} isOpen={isOpen}>
                <DrawerOverlay />
                <DrawerContent>
                    <DrawerCloseButton />
                    <DrawerBody p={0}>
                        <SidebarContent />
                    </DrawerBody>
                </DrawerContent>
            </Drawer>

            {/* Desktop: static sidebar */}
            <Box display={{ base: "none", md: "block" }}>
                <SidebarContent />
            </Box>
        </>
    );
};

export default Sidebar;
