import { Link, Stack } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

import Colors from "@/constants/colors";
import { fontSize } from "@/constants/typography";
import { space } from "@/constants/spacing";

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "Oops!" }} />
      <View style={styles.container}>
        <Text style={styles.title}>This screen doesn&apos;t exist.</Text>

        <Link href="/" style={styles.link}>
          <Text style={styles.linkText}>Go to home screen!</Text>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: space['3xl'],
  },
  title: {
    fontSize: fontSize.xl,
    fontWeight: "bold",
  },
  link: {
    marginTop: space.xl,
    paddingVertical: space.xl,
  },
  linkText: {
    fontSize: fontSize.sm,
    color: Colors.textLink as string,
  },
});
