import { extendTheme } from "@chakra-ui/react";

const config = {
    initialColorMode: "light",
    useSystemColorMode: false,
};

const colors = {
    brand: {
        50: "#f5eefc",
        100: "#e9ddf9",
        200: "#d6bff0",
        300: "#c39ee6",
        400: "#b07edb",
        500: "#8a3fbf",
        600: "#7033a0",
        700: "#56267a",
        800: "#3e1b56",
        900: "#27102f",
    },
};

const fonts = {
    heading: `'Poppins', sans-serif`,
    body: `'Inter', system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial`,
};

const theme = extendTheme({ config, colors, fonts });

export default theme;
