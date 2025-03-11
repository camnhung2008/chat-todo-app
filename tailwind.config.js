/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx}",
        "./src/components/**/*.{js,ts,jsx,tsx}",
        "./src/app/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                green: "#2D9D78",
                lightGreen: "#34B48A",
                blue: "#2774DA",
                lightBlue: "#368BFD",
                darkest: "#15161A",
                darker: "#1E1F25",
                dark: "#2A2D35",
                light: "#FDFDFD",
                gray: "#3E4046",
            },
        },
    },
    plugins: [require("@tailwindcss/forms")],
};
