import { Link, Stack } from "expo-router";
import { StyleSheet, View } from "react-native";

export default function NotFoundScreen() {
	return (
		<>
			<Stack.Screen options={{ title: "Oops... not found" }} />
			<View style={styles.container}>
				<Link href="/index" style={styles.button}>
					Go back to home
				</Link>
			</View>
		</>
	)
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		backgroundColor: "red"
	},
	button: {
		fontSize: 20,
		textDecorationLine: "underline",
		color: "#fff"
	},
})