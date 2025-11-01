import { extendTheme } from "@chakra-ui/react";

const config = {
    initialColorMode: "light",
    useSystemColorMode: false,
};

const colors = {
    brand: {
        50: "#e8e7fb",
        100: "#c5c2f5",
        200: "#a29cec",
        300: "#7e74e4",
        400: "#5b4edc",
        500: "#1C155F",  // ✅ main brand
        600: "#17124c",
        700: "#120e3a",
        800: "#0c0a28",
        900: "#070618",
    },

    accent: {
        50: "#e8f2ff",
        100: "#c4daff",
        200: "#9ec2ff",
        300: "#78aaff",
        400: "#5392ff",
        500: "#407ADB", // ✅ accent button color
        600: "#2f5fab",
        700: "#21457a",
        800: "#142c4d",
        900: "#081423",
    },
};

const fonts = {
    heading: `'Poppins', sans-serif`,
    body: `'Inter', system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial`,
};

const components = {
    Button: {
        baseStyle: {
            fontWeight: "600",
            borderRadius: "md",
        },
        variants: {
            solid: {
                bg: "accent.500",
                color: "white",
                _hover: { bg: "accent.600" },
            },
            outline: {
                borderColor: "accent.500",
                color: "accent.500",
                _hover: { bg: "accent.50" },
            },
        },
    },
};

const theme = extendTheme({ config, colors, fonts, components });

export default theme;
