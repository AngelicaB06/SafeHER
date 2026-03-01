import { Stack } from "expo-router";

export default function RegistroLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="usuaria"
        options={{
          title: "Registro",
          headerBackTitle: "Atrás",
        }}
      />
    </Stack>
  );
}
