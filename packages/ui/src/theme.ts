import { createTheme, MantineColorsTuple } from "@mantine/core";

const ink: MantineColorsTuple = [
  "#f5f5f5",
  "#e6e6e6",
  "#cfcfcf",
  "#b5b5b5",
  "#969696",
  "#757575",
  "#525252",
  "#333333",
  "#1f1f1f",
  "#111111",
];

export const theme = createTheme({
  primaryColor: "ink",
  primaryShade: { light: 9, dark: 1 },
  colors: { ink },
  fontFamily: "var(--font-geist-sans), Arial, sans-serif",
  fontFamilyMonospace: "var(--font-geist-mono), monospace",
  headings: {
    fontFamily: "var(--font-geist-sans), Arial, sans-serif",
    fontWeight: "500",
  },
  defaultRadius: "sm",
  cursorType: "pointer",
  components: {
    Divider: {
      defaultProps: { color: "gray.3" },
    },
    Modal: {
      defaultProps: { overlayProps: { backgroundOpacity: 0.7 } },
    },
    Card: {
      defaultProps: { withBorder: true, shadow: "xs" },
    },
  },
});
