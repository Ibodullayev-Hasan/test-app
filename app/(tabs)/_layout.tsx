import { Tabs } from "expo-router";

export default function TabsLayout() {
	return (
		<Tabs>
			<Tabs.Screen
				name="index"
				options={{
					headerTitle: "Asosiy sahifa",
					headerStyle: {
						backgroundColor:"black",   // header foni
						height: 100,                  // header balandligi (asosan iOS)
					},
					headerTintColor: "#fff",        // back tugma va default rang
					headerTitleStyle: {
						fontWeight: "bold",
						fontSize: 20,
					},
					headerTitleAlign: "center",
				}}
			/>

			<Tabs.Screen
				name="foods"
				options={{
					headerTitle: "Taomlar"
				}}
			/>
			<Tabs.Screen name="+not-found" options={{}} />
		</Tabs>
	);
}
