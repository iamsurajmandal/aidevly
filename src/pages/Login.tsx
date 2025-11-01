import { Box, Input, Button, Heading, VStack } from "@chakra-ui/react";

const Login = () => (
    <Box p={6} >
        <Heading mb={4}>Login</Heading>
        <VStack spacing={4}>
            <Input placeholder="Email" />
            <Input type="password" placeholder="Password" />
            <Button colorScheme="teal" width="100%">
                Login
            </Button>
        </VStack>
    </Box>
);

export default Login;
