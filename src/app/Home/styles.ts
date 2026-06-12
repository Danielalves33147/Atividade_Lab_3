import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#d0d2d8',
    alignItems: "center",
    paddingTop: 62,
  },

  logo: {
    width: 134,
    height: 34,
  },

  form: {
    width: "100%",
    paddingHorizontal: 16,
    gap: 10,
    marginTop: 42,
  },

  content: {
    flex: 1,
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    marginTop: 24,
  },

  filters: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 24,
  },

  item: {
    width: "100%",
    minHeight: 48,
    borderWidth: 1,
    borderColor: "#C3C5CB",
    borderRadius: 8,
    paddingHorizontal: 16,
    justifyContent: "center",
    marginBottom: 12,
  },

  itemName: {
    fontSize: 16,
    color: "#000000",
  },

  empty: {
    textAlign: "center",
    color: "#6B6F7B",
    fontSize: 14,
    marginTop: 32,
  },

  list: {
    paddingBottom: 24,
  }
});