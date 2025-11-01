import { Box, Input, Button, Heading, VStack } from "@chakra-ui/react";

const Signup = () => (
    <Box p={6}>
        <Heading mb={4}>Create Account</Heading>
        <VStack spacing={4}>
            <Input placeholder="Name" />
            <Input placeholder="Email" />
            <Input type="password" placeholder="Password" />
            <Button colorScheme="teal" width="100%">
                Sign Up
            </Button>
        </VStack>
    </Box>
);

export default Signup;
